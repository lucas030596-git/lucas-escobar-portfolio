# Guía de trabajo para el portafolio de Lucas Escobar

## Al empezar un caso

- Trabaja en lucas030596-git/lucas-escobar-portfolio. Revisa los casos y la navegación existentes antes de cambiar código.
- Si Lucas comparte un enlace de Figma, usa Figma MCP o Figwright, según disponibilidad, con el archivo y la selección correctos. Confirma el archivo por nombre o por sesión antes de leer o escribir. Usa el enlace como referencia y edita el archivo solo si lo pide.
- Para el primer borrador, basta con el enlace o las pantallas, el rol de Lucas y el estado del proyecto. Si falta un dato decisivo como permiso para incluir una imagen o alcance de una contribución, pregunta por ese dato concreto. Evita inventar resultados, métricas, decisiones del equipo o conclusiones legales.

## Cómo contar el proyecto

- Usa la estructura de los casos existentes. Cada caso debe tener contenido completo en inglés, español y portugués (EN/ES/PT), con equivalencia semántica y traducciones naturales. Localiza también tarjeta, categoría, título de ruta, navegación, estado, pies de imagen y textos alternativos; respeta el esquema de localización existente en content.js y translations.js. Cuenta el caso en primera persona, con una voz natural. Empieza por la situación de la persona que usa el producto y explica la decisión con un ejemplo de la pantalla.
- Describe la contribución de Lucas con el alcance que él confirme. Identifica como propuestas las iteraciones que solo existen en Figma.
- Integra WCAG, RGPD o EAA solo si explican una decisión relevante. Distingue una medición de diseño de una prueba del producto y un criterio técnico de una obligación legal aplicable. Verifica los requisitos con fuentes oficiales si el caso los cita.

## Miniaturas y capturas

- Reutiliza el sistema de portadas abstractas de Selected work. Usa formas geométricas y el tratamiento de color existente. La portada pública lleva una ilustración anonimizada, sin capturas del producto, texto de interfaz, datos ni marcas.
- Incluye capturas dentro del caso solo cuando Lucas lo pida o autorice. Recorta u oculta datos de ejemplo y elementos identificables según el alcance acordado. Usa pies de imagen que ayuden a entender la decisión y texto alternativo que describa lo visible.

## Protección, revisión y publicación

- Para casos protegidos, reutiliza el formulario y el flujo de desbloqueo existentes. Conserva su diseño y mensajes. Usa la contraseña existente mediante un validador local y evita solicitarla por chat.
- Cifra el texto y las capturas antes de subirlos a cualquier rama pública. La tarjeta y la miniatura abstracta son públicas. Antes de subir el caso, comprueba que el repositorio no contiene copias nuevas de su texto o capturas en claro.
- Prepara una vista previa privada o local para revisión. Publica cuando Lucas lo autorice y se cumplan las condiciones que haya indicado.
- Antes de dar por terminada la publicación, comprueba la tarjeta, la ruta directa, el desbloqueo correcto, el rechazo de una contraseña incorrecta y los archivos del sitio desplegado. GitHub Pages publica una lista fija de archivos. Revisa el workflow si introduces alguno nuevo.

## Flujo automatizado de publicación

- Entrada mínima: enlace de Figma, rol, alcance confirmado y estado del proyecto. Reutiliza contexto previo y verifica los nodos y capturas originales. Mobbin es la fuente preferida para benchmarking visual cuando sea pertinente; distingue evidencia observada de propuestas.
- Extrae únicamente los hitos que explican decisiones: contexto, problema, evidencia, alternativas, trade-offs, propuesta, estado y resultados medidos si existen. No vuelques todos los boards ni publiques enlaces internos de Figma. Para proyectos en curso, indica que la dirección está pendiente de validación o lanzamiento; no inventes impacto.
- Genera las tres versiones lingüísticas con la misma estructura y hechos. Comprueba que no se pierde información al cambiar de idioma y que no se activa un fallback inesperado.
- Inspecciona app.js, content.js, translations.js, portfolio-config.js y el workflow de Pages antes de integrar. Añade el caso al catálogo, slugs, rutas, portada anónima, metadatos y analytics según corresponda. No alteres los casos existentes.
- Mantén un validador y cifrador local reutilizable compatible con el formato vigente (derivación de clave, parámetros y cifrado autenticado). La contraseña solo se introduce localmente o mediante un almacén seguro autorizado; nunca en el chat, código, logs, commits, argumentos visibles ni archivos públicos. Cifra también las imágenes autorizadas y usa el mecanismo de renderizado protegido existente. No confundas ocultación visual con cifrado.
- Si no hay acceso al cifrador o a la clave local, prepara el borrador fuera del repositorio público y detén la subida del contenido protegido; no publiques texto ni imágenes en claro, ni siquiera en una rama o PR. No inventes una contraseña nueva.
- Antes de publicar, ejecuta comprobaciones de sintaxis, esquema, rutas, tres idiomas, assets, ausencia de datos en claro, desbloqueo válido e inválido y despliegue. Usa una rama de revisión cuando convenga, y conserva la autorización de publicación como paso explícito. Comunica qué se verificó y qué queda pendiente.
