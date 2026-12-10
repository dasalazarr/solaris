# Brief · Película de calidad y exportación

- **Fecha y quién lo pide:** 2026-12-10, Diego.
- **Input original:** `raw/research/2026-12-10_input-video-calidad.md`
- **Para quién y dónde se verá:** responsables de calidad y exportación de una industria agroalimentaria. En la pieza por enlace directo `/solaris/calidad-y-exportacion` ([[ADR-0037]]) y como vídeo para enviar tras una conversación.
- **Qué debe quedar claro al terminar:** Solaris cruza tus documentos con tu manual, te enseña la página exacta de cada aviso y no da nada por hecho sin la firma del rol que exige la regla.
- **Función del producto que enseña:** Preguntar, Huecos y Revisar.
- **Proceso y datos:** proceso de muestra `agro` (`product/lib/templates/agro.json`, `product/lib/seeds/agro.ts`), leído por `src/datos-calidad.ts` con el motor de reglas. Si el producto cambia el guion, el render falla.
- **Formatos:** 16:9 (web) y 4:5 (LinkedIn).
- **Duración objetivo:** la de la `Pelicula`, 92 s.

## Qué se aplica del input y qué no

| Del input | Decisión | Por qué |
|---|---|---|
| Volver al concepto de la `Pelicula` | Se aplica: misma estructura (luz → problema → 01 · 02 · 03 → cierre), mismos gestos y ritmo | Diego la aprobó el 06/11 |
| Uso en vivo del producto | Se aplica: todos los planos de función son la interfaz real con el menú de producción (con `Inicio`) | Principio de la dirección visual: la calidad sale de la interfaz verdadera |
| Tesis «más chatbots / contrato» | No se aplica en esta película | El programa agro pide no hablar de IA hasta que pregunten; la apertura habla de cadenas y países |
| «La regla no la decide el modelo» | Se cambia por «La regla de tu manual, evaluada siempre igual» | Misma idea (determinismo) sin nombrar un modelo |
| «No cuenta como hueco» del dato dudoso | No se aplica | En `agro` la fecha leída del escaneo sí abre un hueco (`candidato` en R-AGR-01); el vídeo dice «Hueco hasta validarlo» |

## Guion por planos

| Plano | Leyenda | En pantalla | Dato y fuente |
|---|---|---|---|
| Apertura | «Cada cadena y cada país piden algo distinto.» → «Solaris lo revisa *antes de cargar.*» | Sol y luz | — |
| Problema | «El lote está bien.» «El fallo está en otro documento.» «Y solo se ve *cruzándolos.*» | Cinco hojas; se adelanta el plan de expediciones, marcado «Canadá · sin certificado sanitario» | `EV-AGR-M2`, `-01`, `-11`, `-05`, `-07` |
| 01 Cruza | Pregunta, respuesta citada, página 8 del manual, regla evaluada, «Y si no consta, *no lo afirma.*» | ¿Podemos cargar el 10/11 a Canadá? → No, R-AGR-03; suplente de la D. O. → Sin fuente | `agro.questions[0]` y `[2]`, `EV-AGR-M2`, `EV-AGR-03` |
| 02 Detecta | «Al abrir el proceso, *lo cruza todo.*», dato dudoso, «Cinco huecos…» | Matriz 9 × 5 del motor, fecha del certificado ecológico con confianza 0,74, lista de huecos con su revisión y su página | `matrixFrom`, `gapsFrom`, `MIN_CONFIDENCE` |
| 03 Firma | Rol equivocado bloqueado, borrador editado, aprobación, registro, «Y el hueco *se cierra.*» | REV-AGR-01: Exportación no puede aprobar; Calidad cambia «la primera fecha disponible» por «una fecha antes del 22/11» y firma; 5 → 4 | `roleBlockReason`, `gapsFrom` con la revisión confirmada |
| Cierre | «Revisado *antes de cargar.*» «Firma quien dice tu manual.» | Logo, `illarium.com/solaris`, «Caso ficticio con datos de muestra» | — |

## Cambios en piezas compartidas

- `Titulos.tsx`: `Apertura` y `Cierre` aceptan sus textos; la `Pelicula` usa los de siempre.
- Dominio del cierre y del reel: `solaris.dasalazarr.com` → `illarium.com/solaris`. El primero da 404 desde el 10/12.
- `ventana.tsx`: el menú incluye `Inicio`, como el producto en producción.

## Comprobaciones antes de publicar

- [x] `npm run gate`
- [x] Hojas de contacto en ambos formatos: nada cortado, leyendas sin tapar el foco
- [ ] Render final: sonoridad en torno a −16 LUFS
- [ ] Visto en tiempo real y con sonido por una persona
- [x] Etiqueta de entorno visible en todo plano de producto
- [x] Sin nombres reales combinados con datos inventados
- [x] Lo que afirma el vídeo, lo hace el producto hoy (comprobaciones en `src/datos-calidad.ts`)
- [ ] Diego confirma la publicación
