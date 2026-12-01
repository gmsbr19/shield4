/**
 * Shield 4.0 — recebe as respostas do diagnóstico e grava nesta planilha.
 *
 * Como usar: abra a planilha, vá em Extensões → Apps Script, apague o código de exemplo e cole este
 * arquivo inteiro. O passo a passo completo está no README do site, em "Guardar as respostas no Google Sheets".
 *
 * Quem chama é o servidor do site (/api/respostas), nunca o navegador de quem respondeu: o endereço
 * e o token não aparecem para o público. Sem o token certo, nada é gravado.
 *
 * Três abas, criadas sozinhas no primeiro envio, e nenhuma ligada às outras:
 * - Diagnosticos: uma linha por rodada que a pessoa escolheu enviar (perfil, notas e respostas, sem nome).
 * - Feedback: uma linha por envio do feedback do diagnóstico.
 * - Cartilha: uma linha por avaliação da cartilha.
 * A primeira coluna é um id aleatório (UUID) de cada envio. O feedback e a avaliação da cartilha ganham
 * um id novo a cada envio, nunca o da rodada do diagnóstico: um nome autorizado nunca fica ligado às
 * respostas de uma empresa. Se o mesmo id chegar de novo (a pessoa mudou respostas do diagnóstico e
 * enviou outra vez), a linha é atualizada em vez de duplicada.
 *
 * Não renomeie nem reordene a primeira linha das abas: é ela que diz em que coluna vai cada dado.
 * Colunas novas que o site passar a mandar entram sozinhas no fim.
 */

var ABAS = ['Diagnosticos', 'Feedback', 'Cartilha'];
var MAX_COLUNAS = 60;
var MAX_CABECALHO = 100;
var MAX_TEXTO = 500;
var MAX_NOME_COLUNA = 40;
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Rode uma vez no editor (escolha "configurar" e clique em Executar).
 * Cria o token secreto, guarda nas propriedades do script e mostra no registro de execução.
 * Rodar de novo mostra o mesmo token; para trocar, apague a propriedade TOKEN em
 * Configurações do projeto → Propriedades do script e rode outra vez.
 */
function configurar() {
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty('TOKEN');
  if (!token) {
    token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
    props.setProperty('TOKEN', token);
  }
  Logger.log('Token para a variável GOOGLE_SHEETS_TOKEN na Vercel: ' + token);
}

/** Chamado pelo site a cada envio. Responde sempre em JSON: { ok: true } ou { ok: false, erro }. */
function doPost(e) {
  try {
    var corpo = JSON.parse((e && e.postData && e.postData.contents) || '');
    var token = PropertiesService.getScriptProperties().getProperty('TOKEN');
    if (!token || !tokensIguais(String((corpo && corpo.token) || ''), token)) {
      return responder({ ok: false, erro: 'não autorizado' });
    }
    var aba = validarAba(corpo.aba);
    var linha = validarLinha(corpo.linha);
    var trava = LockService.getScriptLock();
    trava.waitLock(10000);
    try {
      gravar(aba, linha);
    } finally {
      trava.releaseLock();
    }
    return responder({ ok: true });
  } catch (err) {
    return responder({ ok: false, erro: String((err && err.message) || err) });
  }
}

/** Abrir o endereço no navegador só mostra que o app está no ar; não grava nada. */
function doGet() {
  return responder({ ok: true, app: 'Shield 4.0', uso: 'só aceita envios do site' });
}

function gravar(nomeAba, linha) {
  var planilha = SpreadsheetApp.getActiveSpreadsheet();
  var aba = planilha.getSheetByName(nomeAba) || planilha.insertSheet(nomeAba);
  var ultimaColuna = aba.getLastColumn();
  var cabecalho = ultimaColuna > 0 ? aba.getRange(1, 1, 1, ultimaColuna).getValues()[0].map(String) : [];
  var novoCabecalho = juntarCabecalho(cabecalho, Object.keys(linha));
  if (novoCabecalho.length > MAX_CABECALHO) throw new Error('colunas demais na aba ' + nomeAba);
  if (novoCabecalho.length !== cabecalho.length) {
    aba.getRange(1, 1, 1, novoCabecalho.length).setValues([novoCabecalho]).setFontWeight('bold');
    aba.setFrozenRows(1);
  }
  var valores = montarLinha(novoCabecalho, linha);
  var numero = encontrarLinha(aba, linha.id) || aba.getLastRow() + 1;
  var intervalo = aba.getRange(numero, 1, 1, valores.length);
  // Texto fica como texto (sem virar data nem número sozinho); números ficam como números.
  intervalo.setNumberFormats([formatos(valores)]);
  intervalo.setValues([valores]);
}

/** Linha (a partir da 2) cuja primeira coluna é o id; null se ainda não existe. */
function encontrarLinha(aba, id) {
  var ultima = aba.getLastRow();
  if (ultima < 2) return null;
  var achado = aba.getRange(2, 1, ultima - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
  return achado ? achado.getRow() : null;
}

function responder(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- Funções puras (testadas no site em src/lib/armazenamento/appsScript.test.ts) ----------

/** Compara o token sem parar no primeiro caractere diferente. */
function tokensIguais(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length || a.length === 0) return false;
  var dif = 0;
  for (var i = 0; i < a.length; i++) dif |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return dif === 0;
}

function validarAba(aba) {
  if (ABAS.indexOf(aba) === -1) throw new Error('aba desconhecida');
  return aba;
}

/** Aceita só um objeto simples: id (UUID) na primeira chave e valores texto curto, número ou vazio. */
function validarLinha(linha) {
  if (!linha || typeof linha !== 'object' || Array.isArray(linha)) throw new Error('linha inválida');
  var chaves = Object.keys(linha);
  if (chaves.length === 0 || chaves.length > MAX_COLUNAS) throw new Error('número de colunas inválido');
  if (chaves[0] !== 'id' || typeof linha.id !== 'string' || !UUID.test(linha.id)) throw new Error('id inválido');
  for (var i = 0; i < chaves.length; i++) {
    var k = chaves[i];
    var v = linha[k];
    if (k.length === 0 || k.length > MAX_NOME_COLUNA) throw new Error('nome de coluna inválido');
    if (v === null || v === undefined) continue;
    if (typeof v === 'number') {
      if (!isFinite(v)) throw new Error('número inválido em ' + k);
      continue;
    }
    if (typeof v !== 'string') throw new Error('valor inválido em ' + k);
    if (v.length > MAX_TEXTO) throw new Error('texto longo demais em ' + k);
  }
  return linha;
}

/** Mantém o cabeçalho que já existe e acrescenta no fim só as colunas novas. */
function juntarCabecalho(cabecalho, chaves) {
  var novo = cabecalho.slice();
  for (var i = 0; i < chaves.length; i++) {
    if (novo.indexOf(chaves[i]) === -1) novo.push(chaves[i]);
  }
  return novo;
}

/** Valores na ordem do cabeçalho; coluna sem dado fica vazia. */
function montarLinha(cabecalho, linha) {
  return cabecalho.map(function (coluna) {
    var v = Object.prototype.hasOwnProperty.call(linha, coluna) ? linha[coluna] : null;
    if (v === null || v === undefined) return '';
    return typeof v === 'number' ? v : seguro(v);
  });
}

/**
 * Evita que um texto vire fórmula na planilha (por exemplo, um "nome da empresa" que começa com "=").
 * Duas camadas: a célula recebe formato de texto (formatos) e o texto suspeito ganha um apóstrofo no início.
 */
function seguro(texto) {
  var s = String(texto).replace(/[\u0000-\u001f\u007f]/g, ' ');
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function formatos(valores) {
  return valores.map(function (v) {
    return typeof v === 'number' ? '0' : '@';
  });
}
