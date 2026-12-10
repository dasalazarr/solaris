---
id: ADR-0037
type: decision
title: "Pieza de calidad y exportación por enlace directo, fuera de la portada"
status: accepted
owner_role: product
links: ["[[ADR-0032]]", "[[ADR-0036]]", "[[ADR-0030]]", "[[ADR-0028]]", "[[ADR-0010]]"]
evidence: ["raw/research/2026-12-10_diagnostico-landing-feedback-agro.md", "docs/maquetas/calidad-y-exportacion.html"]
updated: 2026-12-10
---

# ADR-0037 · Pieza de calidad y exportación por enlace directo

- Fecha: 2026-12-10
- Estado: aceptada. Diego eligió «pieza por enlace directo» el 10/12.

## Contexto

El 09/12 una pyme agroalimentaria de la Ola 1 recibió la landing general y respondió que no la veía profesional ni alineada con su sector. La landing habla a Compras y Finanzas, enseña un pedido de compra y menciona la IA desde el primer pantallazo, al contrario de lo que pide el guion agro. [[ADR-0036]] solo da página propia a una edición con ≥ 3 conversaciones, y [[ADR-0032]] deja la landing sin nombrar `agro`. Con esas dos reglas, a este comprador solo se le podía mandar material de otro comprador.

## Opciones

1. Seguir mandando la landing general. Ya ha fallado una vez.
2. Página de edición en la landing, enlazada desde la portada. Va contra [[ADR-0036]] antes de pasar la puerta.
3. **Pieza por enlace directo:** página en `/solaris/calidad-y-exportacion`, con `noindex` fijo y cabecera `X-Robots-Tag`, fuera del sitemap y sin enlace desde la portada.
4. PDF para adjuntar. Sin la ventana que se puede pulsar y sin medir visitas.

## Decisión

Opción 3. Una pieza enlazable solo por enlace directo cuenta como «pieza» de [[ADR-0036]], no como página de edición. La puerta de ≥ 3 conversaciones sigue rigiendo para enlazarla desde la portada o indexarla.

- Habla al comprador de calidad con su vocabulario. Sin IA en el titular, interior claro, mono solo en citas e identificadores, sin mascota y con la persona detrás.
- El caso es el proceso de muestra `agro` con sus datos ficticios, copiados del producto en `landing/src/data/agro.ts`.
- En presente, solo lo que hace la demo. Instalación en la empresa y documentos reales van como «En tu piloto».
- No es una puerta al producto por vertical ([[ADR-0028]]): no da acceso a ningún espacio.

## Consecuencias

- **Coste:** medio día de dev. No toca la portada.
- **Coherencia con el producto:** la plantilla `agro` está fusionada desde illariumcore#44 (26/11). La demo de 15 minutos necesita un espacio con código para ese proceso ([[ADR-0028]]); sin comprobar en producción.
- **Riesgo abierto:** las cinco reglas siguen sin revisar por alguien del sector ([[ADR-0032]]). La pieza las enseña a prospectos.
- **Formulario:** reutiliza el de la landing con «Cliente» y «Calidad». Sus fricciones de Calidad (análisis, alérgenos, lotes) vienen del producto y no son las de esta escena.
- **Medición:** Umami registra visitas, el origen del formulario `pieza-calidad-*`, los avisos pulsados (`pieza_calidad_hueco`) y el vídeo (`pieza_calidad_video`: inicio y fin).
- **Vídeo (10/12):** la pieza lleva la `Pelicula` adaptada al proceso `agro` (composición `Calidad` de `video/`, brief `video/briefs/2026-12-10-calidad-y-exportacion.md`). Versión web a 720p en `landing/public/solaris/media/`, con `noindex` en la cabecera. Sin la sección «Quién hay detrás», que Diego pidió quitar.
