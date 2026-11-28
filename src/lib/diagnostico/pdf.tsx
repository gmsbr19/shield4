// Relatório em PDF, gerado no próprio navegador. Só é carregado quando a pessoa clica em
// "Baixar relatório (PDF)" (import dinâmico), então não pesa no resto do diagnóstico.
// Conteúdo, pelo mapa do site: título, data, segmento e porte, nota geral e faixa, nota por área,
// as 3 prioridades com as ações, todas as respostas, o aviso e o endereço do site.
// Cores: valores do tema claro do design system (tokens.json). Fonte: Helvetica, embutida no leitor de PDF.
import { Document, Font, Image, Page, StyleSheet, Text, View, pdf } from '@react-pdf/renderer';
import { AVISO, FUNCOES, MENSAGEM_FAIXA, NOME_FAIXA, NOME_FUNCAO, ROTULO_RESPOSTA } from '@/content/diagnostico/textos';
import { calcular, faixaDaNota, perguntasDaEmpresa } from './calculo';
import type { Faixa, Resposta, Respostas } from './tipos';

// Sem hifenização automática (a padrão é a do inglês).
Font.registerHyphenationCallback((palavra) => [palavra]);

const COR = {
  ink: '#0d1923',
  muted: '#465663',
  accent: '#006e85',
  line: '#d9dee2',
  faixa: { critica: '#ad1f28', vulneravel: '#9e3809', evolucao: '#7a5000', boa: '#106b37' } as Record<Faixa, string>,
};

const s = StyleSheet.create({
  page: { paddingTop: 48, paddingBottom: 48, paddingHorizontal: 48, fontFamily: 'Helvetica', fontSize: 10, lineHeight: 1.45, color: COR.ink },
  logo: { width: 120, height: 25, marginBottom: 20 },
  overline: { fontSize: 8, letterSpacing: 1, color: COR.accent, marginBottom: 6 },
  titulo: { fontFamily: 'Helvetica-Bold', fontSize: 18, lineHeight: 1.2, marginBottom: 8 },
  meta: { color: COR.muted, marginBottom: 2 },
  secao: { marginTop: 22 },
  h2: { fontFamily: 'Helvetica-Bold', fontSize: 12, marginBottom: 8 },
  nota: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 4 },
  notaNum: { fontFamily: 'Helvetica-Bold', fontSize: 30, lineHeight: 1 },
  notaDe: { fontSize: 11, color: COR.muted, marginLeft: 3, marginBottom: 3 },
  faixa: { fontFamily: 'Helvetica-Bold', fontSize: 11, marginLeft: 12, marginBottom: 3 },
  area: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4, borderBottomWidth: 0.5, borderBottomColor: COR.line },
  areaNome: { width: 90 },
  barra: { flexGrow: 1, height: 6, backgroundColor: COR.line, borderRadius: 3, marginHorizontal: 10 },
  barraCheia: { height: 6, borderRadius: 3 },
  areaNota: { width: 64, textAlign: 'right' },
  prio: { marginBottom: 10, paddingLeft: 10, borderLeftWidth: 2, borderLeftColor: COR.accent },
  prioChip: { fontSize: 8, color: COR.muted, marginBottom: 2 },
  prioTitulo: { fontFamily: 'Helvetica-Bold', fontSize: 11, marginBottom: 2 },
  muted: { color: COR.muted },
  resp: { flexDirection: 'row', paddingVertical: 3, borderBottomWidth: 0.5, borderBottomColor: COR.line },
  respId: { width: 30, color: COR.muted },
  respTexto: { flex: 1, paddingRight: 10 },
  respValor: { width: 70, fontFamily: 'Helvetica-Bold', textAlign: 'right' },
  aviso: { marginTop: 22, color: COR.muted },
  endereco: { marginTop: 4, color: COR.accent },
});

export function Relatorio({ respostas, endereco, data, logo }: { respostas: Respostas; endereco: string; data: string; logo?: string }) {
  const r = calcular(respostas);
  const perguntas = perguntasDaEmpresa(respostas);
  return (
    <Document title="Diagnóstico de segurança digital · Shield 4.0" author="Shield 4.0" language="pt-BR">
      <Page size="A4" style={s.page}>
        {/* eslint-disable-next-line jsx-a11y/alt-text -- Image do react-pdf não tem alt */}
        {logo ? <Image style={s.logo} src={logo} /> : null}
        <Text style={s.overline}>RESULTADO</Text>
        <Text style={s.titulo}>Diagnóstico de segurança digital · Shield 4.0</Text>
        <Text style={s.meta}>Data: {data}</Text>
        <Text style={s.meta}>Segmento: {respostas.P1}</Text>
        <Text style={s.meta}>Porte: {respostas.P2} pessoas</Text>

        <View style={s.secao}>
          <Text style={s.h2}>Nota geral</Text>
          <View style={s.nota}>
            <Text style={s.notaNum}>{r.nota}</Text>
            <Text style={s.notaDe}>/100</Text>
            <Text style={[s.faixa, { color: COR.faixa[r.faixa] }]}>{NOME_FAIXA[r.faixa]}</Text>
          </View>
          <Text>{MENSAGEM_FAIXA[r.faixa]}</Text>
        </View>

        <View style={s.secao}>
          <Text style={s.h2}>Nota por área</Text>
          {FUNCOES.map((f) => {
            const n = r.notasPorFuncao[f];
            const cor = COR.faixa[faixaDaNota(n)];
            return (
              <View key={f} style={s.area} wrap={false}>
                <Text style={s.areaNome}>{NOME_FUNCAO[f]}</Text>
                <View style={s.barra}>
                  <View style={[s.barraCheia, { width: `${n}%`, backgroundColor: cor }]} />
                </View>
                <Text style={s.areaNota}>{n}/100</Text>
              </View>
            );
          })}
        </View>

        <View style={s.secao}>
          <Text style={s.h2}>Por onde começar</Text>
          {r.prioridades.map((l, i) => (
            <View key={l.pergunta.id} style={s.prio} wrap={false}>
              <Text style={s.prioChip}>
                {i + 1} · {NOME_FUNCAO[l.pergunta.funcao]} · {l.pergunta.id}
              </Text>
              <Text style={s.prioTitulo}>{l.pergunta.titulo}</Text>
              <Text style={s.muted}>{l.pergunta.risco}</Text>
              <Text>{l.pergunta.acao}</Text>
            </View>
          ))}
        </View>

        <View style={s.secao} break>
          <Text style={s.h2}>Todas as respostas</Text>
          {perguntas.map((q) => (
            <View key={q.id} style={s.resp} wrap={false}>
              <Text style={s.respId}>{q.id}</Text>
              <Text style={s.respTexto}>{q.texto}</Text>
              <Text style={s.respValor}>{ROTULO_RESPOSTA[respostas[q.id] as Resposta]}</Text>
            </View>
          ))}
        </View>

        <Text style={s.aviso}>{AVISO}</Text>
        <Text style={s.endereco}>Shield 4.0 · {endereco}</Text>

      </Page>
    </Document>
  );
}

export async function baixarRelatorio(respostas: Respostas): Promise<void> {
  const data = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const endereco = window.location.host;
  const blob = await pdf(<Relatorio respostas={respostas} endereco={endereco} data={data} logo={`${window.location.origin}/marca/shield-4-0-logotipo-claro.png`} />).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'diagnostico-shield-4-0.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
