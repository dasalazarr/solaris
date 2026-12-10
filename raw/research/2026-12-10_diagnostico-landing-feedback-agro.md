---
type: research
date: 2026-12-10
author_role: cofundador
links: ["[[ADR-0032]]", "[[ADR-0036]]", "[[ADR-0033]]", "[[ADR-0030]]", "[[F06]]"]
---

# Diagnóstico de la landing tras la respuesta de una pyme agroalimentaria

Anonimizado: este repositorio es público. El nombre de la empresa vive solo en el embudo del repositorio privado de contenido.

## Qué pasó

El 09/12 Diego envió el enlace de la landing a una pyme agroalimentaria navarra de la Ola 1 del programa agro. Su respuesta fue que no la veía profesional ni alineada con su sector. Es una conversación: es una señal, no una muestra. El embudo agro tiene esa fila vacía: hay que anotar sus palabras literales.

## Comprobado el 10/12

- La landing publicada está en `www.illarium.com/solaris`, con `noindex`. `www.illarium.com` redirige ahí: no hay otra página de Illarium.
- `solaris.dasalazarr.com` responde `404 DEPLOYMENT_NOT_FOUND`. Cualquier enlace antiguo a ese subdominio está roto.
- Contacto en `solaris@dasalazarr.com` y demo en `illariumcore.vercel.app`.
- Hero: eyebrow «Para Compras y Dirección financiera», caso PC-0412 de 18.450 €, mascota encima del titular y titular que entra palabra a palabra.
- Home: 11 secciones, unas 1.900 palabras, 5 de ellas sobre fondo `ink`, con dos pares de oscuras seguidas.
- La única mención a calidad es la tarjeta «Calidad IFS Food», con lotes y autoclave. No es la escena de una conservera (certificados, cadenas, fichas, expediciones, D.O.).
- La web del prospecto: catálogo con fotografía de producto, verde oscuro y crema, D.O. e I.G.P. en primer plano, tono de origen, rigor y trabajo local.

## Diagnóstico, por peso

1. **Le hablamos a otro comprador.** La página está escrita para Compras y Finanzas de una empresa cualquiera. Quien lleva calidad en una conservera no encuentra ni una palabra suya: especificación de la cadena, ficha técnica, certificado sanitario, anexo, D.O., dossier.
2. **Contradice el propio programa agro.** Su guion dice que no se menciona la IA hasta que pregunten y que la demo solo va si el dolor se confirma. La landing habla de IA, motor, reglas y contrato desde el primer pantallazo. Para este comprador, la landing general no es la pieza que se envía.
3. **El registro visual es el de una herramienta tecnológica.** Noche, oro, mono, identificadores (`PC-0412`, `R-03`), mascota flotante y hoja de ruta con «lo que imaginamos». Para una empresa con décadas de historia, eso se lee como «app de IA», no como proveedor de confianza. La auditoría del 25/11 ya lo apuntaba: mono e identificadores suenan a desarrolladores, la mascota fuera del hero.
4. **No se ve quién hay detrás.** Ni persona, ni cara, ni empresa. El correo es de un dominio personal y la demo vive en `vercel.app`. Para una empresa familiar de Navarra, que haya alguien en Pamplona es un activo y no se usa.

## La tesis

«Las empresas no necesitan más chatbots; necesitan que sus procesos tengan contrato» es tesis de inversor y de aliado. No es una frase que compre un gerente. Para calidad y exportación, la propia plantilla `agro` trae la frase del manual ficticio: «La documentación de calidad no puede depender de la memoria de una persona». La consecuencia que se vende: lo que pide cada cadena y cada país, revisado antes de cargar, con la página que lo exige y la firma de quien corresponde.

## La referencia de diseño (landing de una cuenta para agentes de IA)

Qué tomar:
- Titular de 6 a 9 palabras y una línea de apoyo.
- El producto real, grande, como protagonista.
- Fondo claro, mucho aire y tarjetas cortas, cada una con un trozo de interfaz.
- Un bloque de confianza que nombra el miedo («confiar X a una IA no debería ser un acto de fe») y lo responde con controles concretos. Encaja con los principios 1 y 3.
- Una galería de casos.

Qué no tomar:
- Mascotas 3D, pasteles y tono de consumo.
- Cifras de usuarios: no tenemos y [[ADR-0009]] las prohíbe.

## Oportunidades, por orden

1. **Pieza dirigida de calidad y exportación** para enviar en lugar de la landing: el caso de la conservera ficticia, en su vocabulario, sin IA en el titular, con la persona detrás. Maqueta en `docs/maquetas/calidad-y-exportacion.html`. Medio día de dev para pasarla a la landing si Diego la aprueba.
2. **Confianza en la landing general**, barato: correo en `illarium.com`, la demo en un dominio propio, Diego con nombre y cara, la hoja de ruta reducida a «Hoy / En tu piloto» sin «lo que imaginamos» en la home, la mascota fuera del hero.
3. **Dirección visual clara** para la landing general: interior claro y cálido, un solo bloque oscuro al cierre, mono solo en citas. Se decide después de ver la maqueta.
4. **Oferta de entrada para calidad**, hoy sin escribir: una sesión en la que se escriben con el comprador cinco reglas de su manual y se le enseñan sobre datos ficticios, sin subir documentos ([[ADR-0030]]). Precio y formato los decide Diego.

## Choque con decisiones propuestas

[[ADR-0036]] dice que una edición no tiene página propia sin ≥ 3 conversaciones en 4 semanas, y [[ADR-0032]] que la landing no nombra `agro` sin pasar su puerta. Esta respuesta sugiere que la puerta tiene un problema de huevo y gallina: si a este comprador se le manda material de otro comprador, las conversaciones no llegan. Propuesta: una pieza enlazable solo por enlace directo, sin entrada desde la home y con `noindex`, cuenta como «pieza» y no como «página de edición». Lo decide Diego.

## Sin comprobar

- Qué enlace exacto recibió el prospecto (`illarium.com/solaris` o el subdominio antiguo, que da 404).
- Si abrió las páginas legales o la demo.
- Las certificaciones del prospecto: sus páginas internas devolvieron 429.
