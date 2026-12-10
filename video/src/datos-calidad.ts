// Película de calidad y exportación: lee el proceso de muestra `agro` del producto y su motor.
// Si el producto cambia y el guion deja de ser cierto, el render falla aquí.
import {SAMPLE_NOW, SOLARIS_PACKS} from '../../product/lib/solaris-data';
import {MIN_CONFIDENCE, evaluatePack} from '../../product/lib/rules-engine';
import {gapsFrom, matrixFrom} from '../../product/lib/gaps';
import {roleBlockReason, rolesFor} from '../../product/lib/review-rules';

export const agro = SOLARIS_PACKS.agro;
export const RUTA = 'solaris · caso de muestra · Calidad y exportación';
const resultados = evaluatePack(agro, {now: SAMPLE_NOW});
export const huecosAgro = gapsFrom(agro, resultados);
export const minimoConfianza = MIN_CONFIDENCE;

const pares = huecosAgro.open.map((g) => `${g.objectId}/${g.rule.code}`).sort().join(' ');
if (pares !== 'CERT-DO/R-AGR-05 CERT-ECO/R-AGR-01 CERT-IFS/R-AGR-01 EXP-2611-07/R-AGR-03 REF-101/R-AGR-02') {
  throw new Error(`El motor ya no da los huecos del guion de calidad: ${pares}`);
}

const ev = (id: string) => {
  const e = agro.evidences[id];
  if (!e) throw new Error(`Falta la evidencia ${id} en el proceso agro`);
  return e;
};
/** Título del documento sin la marca «(muestra)», que ya da la etiqueta de entorno. */
export const nombreDoc = (id: string) => ev(id).documentTitle.replace(/\s*\(muestra\)\s*$/, '');
export const numDocumentos = new Set(Object.values(agro.evidences).map((e) => e.documentTitle)).size;
export const PIE = `${agro.shortName} · ${numDocumentos} docs`;

// ---------- Problema: cinco hojas, una marcada ----------
export const HOJAS_PROBLEMA = ['EV-AGR-M2', 'EV-AGR-01', 'EV-AGR-11', 'EV-AGR-05', 'EV-AGR-07'].map(ev);
export const HOJA_MARCADA = 'EV-AGR-11';

// ---------- 01 · Cruza ----------
const q = agro.questions;
export const pregunta = q[0].question;
export const respuesta = q[0].answerByLang.ES.leadSummary;
export const fundamento = q[0].answerByLang.ES.paragraphs[1].text;
export const evPlan = ev('EV-AGR-11');
export const evManual = ev('EV-AGR-M2');
// La barra de evidencia solo marca la frase que aplica a la expedición.
export const [citaCarga, ...restoManual] = evManual.highlightedQuote.split(/(?<=\.) /);
if (!/anexo B/.test(citaCarga) || !/certificado sanitario/.test(citaCarga)) {
  throw new Error('La primera frase del manual (pág. 8) ya no es la de las expediciones al anexo B');
}
export const restoCita = restoManual.join(' ');
if (!pregunta.includes('Canadá') || !respuesta.startsWith('No.')) throw new Error('La pregunta de Canadá ha cambiado');

export const reglaCarga = agro.rules.find((r) => r.code === 'R-AGR-03')!;
const matriz = matrixFrom(agro, resultados);
const estadoDe = (obj: string, regla: string) => matriz.find((r) => r.objectId === obj)?.cells.find((c) => c.rule.code === regla)?.estado;
if (estadoDe('EXP-2611-07', 'R-AGR-03') !== 'incumplida') throw new Error('EXP-2611-07 ya no incumple R-AGR-03');
if (estadoDe('EXP-2611-03', 'R-AGR-03') !== 'conforme') throw new Error('EXP-2611-03 ya no cumple R-AGR-03');

export const preguntaSinFuente = q[2].question;
export const respuestaSinFuente = q[2].answerByLang.ES.leadSummary;
const avisos = q[2].answerByLang.ES.paragraphs.map((p) => p.unverifiedWarning).filter(Boolean);
if (avisos.length !== 1) throw new Error('La respuesta sin fuente ya no lleva un único aviso');
export const avisoSinFuente = avisos[0] as string;
export const evRegistroDO = ev('EV-AGR-03');
export const SIN_SUPLENTE = 'Suplente: sin designar';
if (!evRegistroDO.highlightedQuote.includes(SIN_SUPLENTE)) throw new Error('El registro (fila 3) ya no dice que el dossier de la D. O. no tiene suplente');

export const destinoParado = agro.objects.find((o) => o.id === 'EXP-2611-07')!.attributes.find((a) => a.key === 'pais_destino')!.value;
const revCarga = agro.reviewQueue.find((r) => r.ruleCode === 'R-AGR-03' && r.targetObjectId === 'EXP-2611-07');
if (!revCarga || revCarga.requiredRole !== 'Responsable de exportación') throw new Error('La carga a Canadá ya no espera la firma de Responsable de exportación');
export const firmaCarga = revCarga.requiredRole;

// ---------- 02 · Detecta ----------
const ROTULOS: Record<string, string> = {
  conforme: 'Conforme', incumplida: 'Incumplida', requiere_aprobacion: 'Requiere aprobación',
  candidato: 'Dato por validar', sin_evidencia: 'Falta evidencia', no_aplica: '',
};
export const reglas = agro.rules.map((r) => r.code);
export const filas = matriz.map((r) => {
  const o = agro.objects.find((x) => x.id === r.objectId)!;
  return {
    id: r.objectId,
    titulo: o.title.replace(`${r.objectId} · `, ''),
    celdas: reglas.map((code) => {
      const estado = r.cells.find((c) => c.rule.code === code)?.estado ?? 'no_aplica';
      return {regla: code, estado, rotulo: ROTULOS[estado]};
    }),
  };
});
if (filas.length !== 9 || reglas.length !== 5) throw new Error(`La matriz del vídeo asume 9 × 5 y es ${filas.length} × ${reglas.length}`);

export const datoDudoso = huecosAgro.pendingData[0];
if (huecosAgro.pendingData.length !== 1 || datoDudoso.objectId !== 'CERT-ECO' || datoDudoso.confidence >= MIN_CONFIDENCE) {
  throw new Error('El dato por validar del guion de calidad ha cambiado');
}

const ORDEN = ['EXP-2611-07', 'REF-101', 'CERT-DO', 'CERT-IFS'];
export const tarjetas = ORDEN.map((obj) => {
  const g = huecosAgro.open.find((x) => x.objectId === obj)!;
  if (!g.review) throw new Error(`El hueco de ${obj} ya no propone una revisión`);
  return {objeto: obj, codigo: g.rule.code, estado: g.estado, titulo: g.review.title, fuente: `${nombreDoc(g.rule.evidenceId)} · pág. ${ev(g.rule.evidenceId).page}`};
});

// ---------- 03 · Firma ----------
const rev = agro.reviewQueue.find((r) => r.id === 'REV-AGR-01');
if (!rev || rev.category !== 'aprobacion' || rev.ruleCode !== 'R-AGR-01' || rev.targetObjectId !== 'CERT-IFS') {
  throw new Error('REV-AGR-01 ya no es la aprobación de la renovación del IFS Food');
}
export const revisionIFS = rev;
export const rolEquivocado = 'Responsable de exportación';
if (!rolesFor(agro).includes(rolEquivocado)) throw new Error(`«${rolEquivocado}» ya no es un rol del proceso agro`);
const bloqueo = roleBlockReason(rolEquivocado, rev);
if (!bloqueo) throw new Error(`${rolEquivocado} ya puede aprobar la renovación del IFS: el guion deja de ser cierto`);
export const motivoBloqueo = bloqueo;

const caducidad = agro.objects.find((o) => o.id === 'CERT-IFS')!.attributes.find((a) => a.key === 'fecha_caducidad')!.value;
export const EDITA_ANTES = 'la primera fecha disponible';
export const EDITA_DESPUES = `una fecha antes del ${caducidad.slice(0, 5)}`;
if (!rev.proposedDraft.includes(EDITA_ANTES)) throw new Error('El borrador del IFS ya no contiene el fragmento que se edita en el vídeo');
export const evReglaIFS = ev(agro.rules.find((r) => r.code === 'R-AGR-01')!.evidenceId);

// Al aprobarla, el hueco de R-AGR-01 en CERT-IFS se cierra y quedan uno menos.
const tras = gapsFrom(
  {...agro, reviewQueue: agro.reviewQueue.map((r) => (r.id === rev.id ? {...r, executionState: 'CONFIRMADA' as const, decidedBy: rev.requiredRole} : r))},
  resultados,
);
export const abiertosAntes = huecosAgro.open.length;
export const abiertosDespues = tras.open.length;
if (abiertosDespues !== abiertosAntes - 1) throw new Error(`Aprobar REV-AGR-01 ya no cierra un hueco (${abiertosAntes} → ${abiertosDespues})`);

const NUMEROS: Record<number, string> = {3: 'Tres', 4: 'Cuatro', 5: 'Cinco', 6: 'Seis'};
export const enLetra = (n: number) => {
  if (!NUMEROS[n]) throw new Error(`Falta ${n} en enLetra`);
  return NUMEROS[n];
};
