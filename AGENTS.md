# Guía de trabajo para el portafolio de Lucas Escobar

## Solicitud breve

> Prepara el siguiente caso para lucasescobar.me usando Figwright: [ENLACE]. Sigue el flujo de casos del portafolio y déjame una vista previa privada para aprobar antes de publicar.

El enlace a la sección de Figma basta para empezar. Aplica estas pautas aunque Lucas solo comparta el enlace y pida preparar o reparar un caso.

## Ruta rápida para el siguiente caso

- Reutiliza este checkout. Comprueba `git status -sb`, `git fetch origin main` y la base de la rama. Conserva los cambios locales. Antes de editar ejecuta `node scripts/case-release.mjs sync ID` con el slug real. Integra `origin/main` en limpio y conserva la rama. Antes de publicar el flujo vuelve a comprobar la base. Si las herramientas solo están en `codex/reader-workflow`, conserva esa rama como base local e incorpora los avances de main.
- Consulta únicamente la sección facilitada en Figwright. Usa `scripts/case-figwright.mjs` con caché por sesión de lectura, inventario y selección de estados. Reutiliza los textos y las imágenes por hash. Lee primero los frames de escritorio, los estados alternativos y las diferencias móviles. Extrae solo imágenes autorizadas con sus archivos originales. Para portadas y componentes compartidos prevalece la versión de GitHub. No repitas una auditoría del sitio por cada caso. Agrupa las dudas decisivas que queden tras revisar el material.
- GoodRec (`mobile-onboarding`) es la referencia para pantallas de teléfono. Holafly (`bulk-workflows`) es la referencia para el ejemplo guiado con tabla, límite y galería. Holafly Monitoreo de red (`network-monitoring`) es la referencia para comparar dos escenarios manteniendo el mismo paso. Usa las plantillas `phone`, `guided` o `compare` de `case-init.mjs` según la historia. Para otro tipo de interacción amplía el lector compartido sin imponer el ejemplo de Holafly.
- Lee [el flujo local](scripts/CASES.md) antes de crear un borrador. Usa `case-init.mjs`, `case-check.mjs` y `case-session.ps1`. Evita crear nuevos validadores por proyecto. No imprimas el catálogo cifrado ni el texto íntegro de los frames en la conversación.
- Reutiliza las tipografías, colores, índice animado, desplazamiento sincronizado, zoom, navegación táctil y por teclado y preferencia de movimiento reducido. Prueba el nuevo caso y revisa las otras referencias si cambias el lector. No cambies la portada pública, la home ni otros casos sin necesidad.
- Usa `case-session.ps1 -Mode prepare -Review` con ID y borrador para un caso del lector con tarjeta existente. Deja la ventana abierta durante la revisión para reutilizar la clave y comprobar el despliegue. No uses `-Once` en ese flujo. La sesión caduca tras 15 minutos de inactividad.

## Al empezar un caso

- Trabaja en lucas030596-git/lucas-escobar-portfolio. Revisa los casos y la navegación existentes antes de cambiar código.
- Usa Figwright por defecto. Confirma el archivo por nombre o sesión y limita la lectura al nodo compartido y sus descendientes. Si Figwright no está disponible, usa Figma MCP con el mismo alcance, salvo que Lucas haya pedido exclusivamente Figwright. Edita Figma solo si Lucas lo pide.
- Identifica el proyecto y su tarjeta, el rol de Lucas, el alcance de su contribución y el estado del trabajo a partir del material y de lo que Lucas ya confirmó. Distingue el producto existente de las iteraciones propuestas. No deduzcas un lanzamiento por el acabado de las pantallas.
- Si falta información decisiva o hay contradicciones, reúne las preguntas en un solo mensaje. Pregunta solo por lo que siga sin resolverse, como la autoría de una decisión o el permiso para incluir material externo. Avanza con las partes que no dependan de la respuesta.

## Cómo contar el proyecto

- Usa la estructura de los casos existentes. Cada caso debe tener contenido completo en inglés, español y portugués (EN/ES/PT), con equivalencia semántica y traducciones naturales. Localiza también tarjeta, categoría, título de ruta, navegación, estado, pies de imagen y textos alternativos; respeta el esquema de localización existente en content.js y translations.js. Cuenta el caso en primera persona, con una voz natural. Empieza por la situación de la persona que usa el producto y explica la decisión con un ejemplo de la pantalla.
- Explica qué investigué, qué observé y cómo influyó en mis decisiones. Cuando haya alternativas documentadas, cuenta qué ofrecía cada una, qué se sacrificaba y por qué elegí una. Atribuye al equipo lo que le corresponda.
- Distingue observaciones, hipótesis, propuestas y resultados medidos. Usa solo resultados respaldados por el material. Si el trabajo quedó en Figma, explica qué falta validar. Presenta los datos de una simulación como ejemplos.
- Escribe con una voz cercana y profesional. Evita frases genéricas de UX, jerga innecesaria y fórmulas repetitivas. Selecciona las pantallas que mejor expliquen cada decisión. Incluye estados alternativos o interacciones cuando ayuden a entender sus consecuencias.
- Integra WCAG, RGPD o EAA solo si explican una decisión relevante. Distingue una medición de diseño de una prueba del producto y un criterio técnico de una obligación legal aplicable. Verifica los requisitos con fuentes oficiales si el caso los cita.

## Miniaturas y capturas

- Reutiliza el sistema de portadas abstractas de Selected work. Usa formas geométricas y el tratamiento de color existente. La portada pública lleva una ilustración anonimizada, sin capturas del producto, texto de interfaz, datos ni marcas.
- Lucas autoriza por defecto las imágenes integradas en los frames de Figma que comparte para cada caso, únicamente dentro del caso cifrado. No vuelvas a pedir permiso para esas imágenes. La autorización no cubre portadas públicas, fuentes externas, enlaces a documentos ni otras secciones de Figma. Guarda los originales y el borrador fuera del repositorio y del servidor. Recorta u oculta datos de ejemplo y elementos identificables según el alcance acordado. Usa pies de imagen que ayuden a entender la decisión y texto alternativo que describa lo visible.

## Protección, revisión y publicación

- Para casos protegidos, reutiliza el formulario y el flujo de desbloqueo existentes. Conserva su diseño y mensajes. Usa la contraseña existente mediante un validador local y evita solicitarla por chat.
- Cifra el texto y las capturas antes de subirlos a cualquier rama pública. La tarjeta y la miniatura abstracta son públicas. Antes de subir el caso, comprueba que el repositorio no contiene copias nuevas de su texto o capturas en claro.
- Antes de entregar, recorre la vista privada en móvil y escritorio. Comprueba la legibilidad, los recortes, el orden de las pantallas, el índice, la navegación, el zoom y los gestos aplicables. Cambia entre EN, ES y PT y revisa que se mantengan los hechos, quepan los textos y no aparezcan traducciones de respaldo inesperadas.
- Entrega el enlace privado navegable y verificado junto con el identificador de revisión. Resume las decisiones editoriales y señala las limitaciones o pruebas pendientes. Si una comprobación está bloqueada, indica cuál y qué falta para completarla.
- Espera siempre la aprobación explícita de Lucas para publicar la versión concreta. La autorización de imágenes, la contraseña, un identificador de revisión o la aprobación de un caso anterior nunca autorizan publicar.
- Antes de dar por terminada la publicación, comprueba la tarjeta, la ruta directa, el desbloqueo correcto, el rechazo de una contraseña incorrecta y los archivos del sitio desplegado. GitHub Pages publica una lista fija de archivos. Revisa el workflow si introduces alguno nuevo.

## Flujo automatizado de publicación

- Sigue [CASES.md](scripts/CASES.md). La preparación solo genera una revisión local. Revisa el diff, los archivos y el identificador. Cuando Lucas autorice publicar esa versión, usa `node scripts/case-release.mjs publish-approved ID TOKEN`. No ejecutes ese comando antes de su aprobación. Si cambian el contenido o la base revisada, crea otra revisión y espera su aprobación. No empujes la rama de herramientas ni uses force push.
- Para tarjetas nuevas, casos editoriales o cambios fuera de la lista permitida sigue la integración manual con las mismas garantías. Nunca amplíes la lista automáticamente. Si la sesión termina antes de verificar, usa el modo local de Windows `live`. Confirma el resultado antes de anunciar que está publicado.

- Verifica los nodos y las capturas originales. Si Lucas pide comparar referencias externas, prioriza Mobbin para la investigación visual y distingue lo observado de las propuestas. Respeta los permisos de uso de imágenes.
- Extrae únicamente los hitos que explican decisiones: contexto, problema, evidencia, alternativas, trade-offs, propuesta, estado y resultados medidos si existen. No vuelques todos los boards ni publiques enlaces internos de Figma. Para proyectos en curso, indica que la dirección está pendiente de validación o lanzamiento; no inventes impacto.
- Genera las tres versiones lingüísticas con la misma estructura y hechos. Comprueba que no se pierde información al cambiar de idioma y que no se activa un fallback inesperado.
- Inspecciona app.js, content.js, translations.js, portfolio-config.js y el workflow de Pages antes de integrar. Añade el caso al catálogo, slugs, rutas, portada anónima, metadatos y analytics según corresponda. No alteres los casos existentes.
- Mantén un validador y cifrador local reutilizable compatible con el formato vigente (derivación de clave, parámetros y cifrado autenticado). La contraseña solo se introduce localmente o mediante un almacén seguro autorizado; nunca en el chat, código, logs, commits, argumentos visibles ni archivos públicos. Cifra también las imágenes autorizadas y usa el mecanismo de renderizado protegido existente. No confundas ocultación visual con cifrado.
- Si no hay acceso al cifrador o a la clave local, prepara el borrador fuera del repositorio público y detén la subida del contenido protegido; no publiques texto ni imágenes en claro, ni siquiera en una rama o PR. No inventes una contraseña nueva.
- Antes de publicar, ejecuta comprobaciones de sintaxis, esquema, rutas, tres idiomas, assets, ausencia de datos en claro, desbloqueo válido e inválido y despliegue. Usa una rama de revisión cuando convenga, y conserva la autorización de publicación como paso explícito. Comunica qué se verificó y qué queda pendiente.
