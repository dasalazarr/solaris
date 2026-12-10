import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {c, f} from './tokens';
import {Camara, Destello, Entorno, Foco, Fondo, Leyendas, Sfx, tw, useResorte} from './fx';
import {CX, CY, Estado, Ventana} from './ventana';
import {PIE, RUTA, datoDudoso, enLetra, filas, huecosAgro, minimoConfianza, reglas, tarjetas} from './datos-calidad';

export const DUR_DETECTA_CALIDAD = 610;
const INICIO = 70;
const PASO = 3;
const LISTA = 326;

// Matriz de 9 objetos × 5 reglas dentro del área de contenido (1204 × 812).
const X0 = 340;
const COL = 166;
const ANCHO = 156;
const Y0 = 118;
const FILA = 66;
const ALTO = 54;
const FOCO = {fila: filas.findIndex((r) => r.id === datoDudoso.objectId), col: 0};
const HUECO = ['incumplida', 'sin_evidencia', 'requiere_aprobacion', 'candidato'];
const coma = (n: number) => n.toFixed(2).replace('.', ',');

const estilo = (e: string) =>
  ({
    conforme: {bg: c.salvia, fg: c.salviaInk, borde: 'rgba(30,107,58,.25)'},
    incumplida: {bg: c.arcilla, fg: c.arcillaInk, borde: 'rgba(140,42,31,.35)'},
    sin_evidencia: {bg: c.arcilla, fg: c.arcillaInk, borde: 'rgba(140,42,31,.35)'},
    requiere_aprobacion: {bg: c.solarSoft, fg: c.solarInk, borde: 'rgba(138,90,0,.35)'},
    candidato: {bg: '#fffaf0', fg: c.solarInk, borde: 'rgba(138,90,0,.55)'},
  })[e] ?? {bg: 'transparent', fg: 'rgba(13,15,20,.3)', borde: 'rgba(13,15,20,.14)'};

const Celda: React.FC<{i: number; rotulo: string; estado: string; x: number; y: number; atenua: number}> = ({i, rotulo, estado, x, y, atenua}) => {
  const fr = useCurrentFrame();
  const de = INICIO + i * PASO;
  const p = useResorte(de + 6, 14, 0.7);
  const s = estilo(estado);
  const aplica = estado !== 'no_aplica';
  const barre = aplica && fr >= de && fr < de + 12;
  const hueco = HUECO.includes(estado);
  const onda = tw(fr, de + 6, de + 36);
  return (
    <Foco d={atenua} style={{position: 'absolute', left: x, top: y, width: ANCHO, height: ALTO}}>
      {hueco && fr >= de + 6 && onda < 1 ? (
        <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `3px solid ${s.fg}`, opacity: (1 - onda) * 0.7, transform: `scale(${1 + onda * 0.18})`}} />
      ) : null}
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: s.bg, border: `1.5px ${aplica && estado !== 'candidato' ? 'solid' : 'dashed'} ${s.borde}`, opacity: Math.min(1, p) * (aplica ? 1 : 0.8), transform: `scale(${0.86 + p * 0.14})`, display: 'grid', placeItems: 'center', padding: 6, textAlign: 'center'}}>
        <span style={{fontSize: aplica ? 15.5 : 18, fontWeight: aplica ? 600 : 400, lineHeight: 1.15, color: s.fg}}>{aplica ? rotulo : '—'}</span>
      </div>
      {barre ? (
        <div style={{position: 'absolute', inset: -5, borderRadius: 15, overflow: 'hidden', pointerEvents: 'none', boxShadow: `0 0 0 3px ${c.solar}, 0 0 34px rgba(242,181,68,.7)`}}>
          <div style={{position: 'absolute', top: 0, bottom: 0, width: 70, left: `${tw(fr, de, de + 12, -30, 110, (x) => x)}%`, background: 'linear-gradient(90deg, transparent, rgba(242,181,68,.75), transparent)'}} />
        </div>
      ) : null}
    </Foco>
  );
};

const Matriz: React.FC = () => {
  const fr = useCurrentFrame();
  const foco = Math.min(tw(fr, 232, 256), 1 - tw(fr, 304, 322));
  const nota = Math.min(tw(fr, 244, 262), 1 - tw(fr, 304, 318));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - tw(fr, LISTA - 6, LISTA + 12), transform: `scale(${1 - tw(fr, LISTA - 6, LISTA + 18) * 0.05})`}}>
      <Foco d={foco} style={{position: 'absolute', inset: 0}}>
        <div style={{position: 'absolute', left: 28, top: 24, fontSize: 28, fontWeight: 600, letterSpacing: '-.02em'}}>Cruce de reglas y objetos</div>
        {reglas.map((r, i) => (
          <div key={r} style={{position: 'absolute', left: X0 + i * COL, width: ANCHO, top: 78, textAlign: 'center', fontFamily: f.mono, fontSize: 18, fontWeight: 500, opacity: tw(fr, 18 + i * 4, 36 + i * 4)}}>{r}</div>
        ))}
        {filas.map((m, i) => (
          <div key={m.id} style={{position: 'absolute', left: 28, width: 296, top: Y0 + i * FILA + 6, opacity: tw(fr, 24 + i * 4, 44 + i * 4)}}>
            <div style={{fontFamily: f.mono, fontSize: 17, fontWeight: 500}}>{m.id}</div>
            <div style={{fontSize: 14.5, color: c.muted, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{m.titulo}</div>
          </div>
        ))}
      </Foco>
      {filas.flatMap((m, a) =>
        m.celdas.map((x, b) => (
          <Celda key={`${m.id}${x.regla}`} i={a * reglas.length + b} rotulo={x.rotulo} estado={x.estado} x={X0 + b * COL} y={Y0 + a * FILA} atenua={a === FOCO.fila && b === FOCO.col ? 0 : foco} />
        )),
      )}
      {/* Por qué esa celda no cuenta como cumplida: la fecha se leyó de un escaneo. */}
      <div style={{position: 'absolute', left: X0 + COL + 4, top: Y0 + FOCO.fila * FILA - 4, width: 430, padding: '12px 16px', borderRadius: 12, background: '#fff', border: `1px solid ${c.line}`, boxShadow: '0 18px 40px -18px rgba(13,15,20,.45)', opacity: nota, transform: `translateX(${(1 - nota) * -20}px)`}}>
        <div style={{fontFamily: f.mono, fontSize: 15, color: c.muted}}>{datoDudoso.objectId} · {datoDudoso.label}</div>
        <div style={{fontSize: 18, fontWeight: 600, marginTop: 4}}>{datoDudoso.value}</div>
        <div style={{fontFamily: f.mono, fontSize: 15, color: c.solarInk, marginTop: 6}}>Confianza {coma(datoDudoso.confidence)} · mínimo {coma(minimoConfianza)}</div>
      </div>
    </div>
  );
};

const Tarjeta: React.FC<{i: number; objeto: string; codigo: string; titulo: string; fuente: string; estado: string; atenua: number}> = ({i, objeto, codigo, titulo, fuente, estado, atenua}) => {
  const fr = useCurrentFrame();
  const p = tw(fr, LISTA + 8 + i * 8, LISTA + 40 + i * 8);
  const tono = estado === 'requiere_aprobacion' ? 'solar' : 'arcilla';
  const rotulo = estado === 'requiere_aprobacion' ? 'Requiere aprobación' : 'Incumplida';
  return (
    <Foco d={atenua} style={{position: 'absolute', left: 32, width: 1140, top: 80 + i * 116, height: 106, opacity: p * (1 - atenua * 0.62), transform: `translateY(${(1 - p) * 60}px)`, filter: p < 1 ? `blur(${(1 - p) * 10}px)` : atenua > 0.01 ? `blur(${atenua * 3}px)` : undefined}}>
      <div style={{position: 'absolute', inset: 0, background: '#fff', borderRadius: 16, border: `1px solid ${c.line}`, padding: '13px 22px', boxShadow: '0 10px 28px -18px rgba(13,15,20,.35)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontFamily: f.mono, fontSize: 16, color: c.muted}}>Regla {codigo} · {objeto}</span>
          <Estado tono={tono} size={15}>{rotulo}</Estado>
        </div>
        <div style={{fontSize: 21, fontWeight: 600, marginTop: 2, letterSpacing: '-.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{titulo}</div>
        <div style={{fontFamily: f.mono, fontSize: 15, color: 'rgba(13,15,20,.62)', marginTop: 3}}>{fuente}</div>
      </div>
    </Foco>
  );
};

const Lista: React.FC = () => {
  const fr = useCurrentFrame();
  const foco = tw(fr, 452, 480);
  const n = Math.floor(tw(fr, LISTA + 8, LISTA + 44, 0, huecosAgro.open.length + 0.01));
  const barra = tw(fr, 480, 530, 0, datoDudoso.confidence);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: tw(fr, LISTA, LISTA + 12)}}>
      <Foco d={foco} style={{position: 'absolute', left: 32, top: 22, right: 32}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 12, fontSize: 30, fontWeight: 600, letterSpacing: '-.02em'}}>
          <span style={{fontFamily: f.mono, color: c.arcillaInk}}>{n}</span> huecos abiertos
        </div>
      </Foco>
      {tarjetas.map((t, i) => (
        <Tarjeta key={t.objeto} i={i} atenua={foco} {...t} />
      ))}
      <div style={{position: 'absolute', left: 32, width: 1140, top: 552, height: 238, borderRadius: 16, border: `1.5px dashed rgba(138,90,0,.45)`, background: '#fffaf0', padding: '18px 26px', opacity: tw(fr, LISTA + 44, LISTA + 72), transform: `translateY(${tw(fr, LISTA + 44, LISTA + 72, 40, 0)}px)`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{fontSize: 21, fontWeight: 600}}>Datos por validar ({huecosAgro.pendingData.length})</span>
          <Estado tono="solar" size={16}>Hueco hasta validarlo</Estado>
        </div>
        <div style={{fontFamily: f.mono, fontSize: 18, color: c.muted, marginTop: 10}}>{datoDudoso.objectId} · {datoDudoso.label}: {datoDudoso.value}</div>
        <div style={{position: 'relative', height: 16, borderRadius: 99, background: '#efe9db', marginTop: 44}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${barra * 100}%`, borderRadius: 99, background: c.solar}} />
          <div style={{position: 'absolute', left: `${minimoConfianza * 100}%`, top: -10, bottom: -10, width: 3, background: c.ink}} />
          <div style={{position: 'absolute', left: `${minimoConfianza * 100}%`, top: -38, transform: 'translateX(-50%)', fontFamily: f.mono, fontSize: 17}}>mínimo {coma(minimoConfianza)}</div>
          <div style={{position: 'absolute', left: `${barra * 100}%`, top: 24, transform: 'translateX(-50%)', fontFamily: f.mono, fontSize: 20, fontWeight: 500, color: c.solarInk}}>{coma(barra)}</div>
        </div>
      </div>
    </div>
  );
};

export const DetectaCalidad: React.FC = () => {
  const fr = useCurrentFrame();
  const fx = CX + X0 + ANCHO / 2 + 200;
  const fy = CY + Y0 + FOCO.fila * FILA + 40;
  return (
    <AbsoluteFill>
      <Fondo />
      <Camara
        k={[
          {f: 0, x: 700, y: 480, z: 0.8, rx: 26, ry: 8, rz: -1.5},
          {f: 56, x: 770, y: 440, z: 0.98},
          {f: 215, x: 780, y: 448, z: 1.01},
          {f: 256, x: fx, y: fy, z: 1.75, zv: 1.4},
          {f: 306, x: fx, y: fy, z: 1.84, zv: 1.46},
          {f: 336, x: 790, y: 350, z: 1.2},
          {f: 440, x: 790, y: 365, z: 1.24},
          {f: 482, x: 798, y: 720, z: 1.48, zv: 1.3},
          {f: 600, x: 798, y: 725, z: 1.54, zv: 1.32},
        ]}
      >
        <Ventana
          activo="Huecos"
          ruta={RUTA}
          pie={PIE}
          cuenta={fr >= LISTA ? <span style={{fontFamily: f.mono, fontSize: 14, padding: '1px 8px', borderRadius: 99, background: c.arcilla, color: c.arcillaInk}}>{huecosAgro.open.length}</span> : null}
        >
          {fr < LISTA + 14 ? <Matriz /> : null}
          {fr >= LISTA ? <Lista /> : null}
        </Ventana>
        <Destello de={14} />
      </Camara>
      <Leyendas
        items={[
          {t: 'No hace falta preguntar.', de: 8, a: 88},
          {t: 'Al abrir el proceso, *lo cruza todo.*', de: 96, a: 222},
          {t: 'Lo que no ha comprobado, *no lo da por cumplido.*', de: 236, a: 318},
          {t: `${enLetra(huecosAgro.open.length)} huecos. Cada uno, con su regla y *su fuente.*`, de: 338, a: 446},
          {t: 'Una lectura dudosa no cuenta hasta que *la validas.*', de: 468, a: 600},
        ]}
      />
      <Entorno />
      <Sfx n="whoosh" at={4} v={0.35} />
      {filas.flatMap((m, a) =>
        m.celdas.map((x, b) =>
          x.estado === 'no_aplica' ? null : (
            <Sfx key={`${a}${b}`} n={HUECO.includes(x.estado) ? 'alert' : 'tick'} at={INICIO + (a * reglas.length + b) * PASO + 6} v={HUECO.includes(x.estado) ? 0.32 : 0.36} />
          ),
        ),
      )}
      <Sfx n="whoosh-soft" at={232} v={0.22} />
      <Sfx n="whoosh" at={LISTA - 6} v={0.26} />
      <Sfx n="whoosh-soft" at={456} v={0.2} />
    </AbsoluteFill>
  );
};
