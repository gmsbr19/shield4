// Recebe as respostas do diagnóstico (só quando a pessoa escolhe contribuir), o feedback e a avaliação da cartilha. Valida o corpo com zod e guarda só o que o esquema permite.
// Não lê cabeçalhos (IP, navegador) e não registra a requisição; em caso de falha, o log mostra só o motivo.
import { armazenamento } from '@/lib/armazenamento';
import { calcular } from '@/lib/diagnostico/calculo';
import { esquemaEnvio } from '@/lib/diagnostico/envio';

const LIMITE_BYTES = 8 * 1024;

export async function POST(request: Request): Promise<Response> {
  let texto: string;
  try {
    texto = await request.text();
  } catch {
    return Response.json({ erro: 'corpo inválido' }, { status: 400 });
  }
  if (texto.length > LIMITE_BYTES) return Response.json({ erro: 'corpo grande demais' }, { status: 413 });

  let corpo: unknown;
  try {
    corpo = JSON.parse(texto);
  } catch {
    return Response.json({ erro: 'JSON inválido' }, { status: 400 });
  }
  const r = esquemaEnvio.safeParse(corpo);
  if (!r.success) return Response.json({ erro: 'dados inválidos' }, { status: 400 });

  const data = new Date().toISOString().slice(0, 10);
  try {
    if (r.data.tipo === 'diagnostico') {
      const { id, perfil, respostas } = r.data;
      const res = calcular({ ...perfil, ...respostas });
      await armazenamento.salvarDiagnostico({
        id,
        data,
        perfil,
        respostas,
        nota: res.nota,
        faixa: res.faixa,
        notasPorFuncao: res.notasPorFuncao,
        naoSei: res.naoSei,
      });
    } else if (r.data.tipo === 'feedback') {
      const { id, f1, f2, f3, consentimento, empresa } = r.data;
      await armazenamento.salvarFeedback({ id, data, f1, f2, f3, ...(consentimento && empresa ? { empresa } : {}) });
    } else {
      const { id, clareza, utilidade, repassaria, comentario, consentimento, nome, cargo, empresa } = r.data;
      await armazenamento.salvarCartilha({
        id,
        data,
        clareza,
        utilidade,
        repassaria,
        ...(comentario ? { comentario } : {}),
        ...(consentimento ? { ...(nome ? { nome } : {}), ...(cargo ? { cargo } : {}), ...(empresa ? { empresa } : {}) } : {}),
      });
    }
  } catch (err) {
    // Só o motivo da falha (configuração, planilha fora do ar); nenhum dado da pessoa entra no log.
    console.error('[api/respostas] não foi possível guardar:', err instanceof Error ? err.message : 'erro desconhecido');
    return Response.json({ erro: 'não foi possível guardar' }, { status: 503 });
  }
  return new Response(null, { status: 204 });
}
