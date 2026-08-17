# FocusWrite — Dirección visual

## Tres enfoques considerados

### Theme Name: Papel de estudio
Very Brief Intro: Una experiencia cálida y editorial inspirada en cuadernos de estudio, con marfil, tinta y acentos terracota. Busca que escribir se sienta como entrar en una mesa ordenada y silenciosa.
Probability: 0.07

### Theme Name: Archivo nocturno
Very Brief Intro: Un espacio oscuro de concentración con contraste suave, líneas finas y una señal cromática ámbar. Busca reducir el ruido visual sin caer en el estilo cyberpunk.
Probability: 0.03

### Theme Name: Quiet Grid
Very Brief Intro: Minimalismo suizo contemporáneo con blancos rotos, geometría modular y un acento verde salvia. Busca claridad, ritmo y sensación de herramienta editorial profesional.
Probability: 0.09

## Enfoque elegido: Papel de estudio

### Design Movement
Editorial modernism con referencias a papelería de estudio, diseño de libros y herramientas analógicas de escritura.

### Core Principles
1. La interfaz debe desaparecer mientras se escribe: el contenido ocupa el centro y el chrome queda contenido en bordes discretos.
2. Cada control debe parecer una herramienta de escritorio, no un adorno de software.
3. La jerarquía se construye con tipografía, espacio y temperatura de color, evitando ruido visual.
4. El modo enfoque debe sentirse como cambiar de habitación: una transición suave a una superficie limpia.

### Color Philosophy
El marfil de papel funciona como superficie amable y de baja fatiga; el grafito aporta lectura y seriedad; el terracota "señal" marca acciones y estado sin parecer tecnológico; el verde salvia se reserva para confirmaciones y guardado. La paleta crea una sensación de estudio habitado, sereno y preciso.

### Layout Paradigm
Composición editorial asimétrica: una rail lateral estrecha para documentos y estadísticas, un lienzo central amplio para escribir y una barra superior mínima que funciona como regla de herramientas. En móvil, la rail se convierte en bandeja contextual.

### Signature Elements
- Regla superior fina con indicadores de estado y atajos.
- Motivo de punto terracota para señalar el estado de guardado y acciones primarias.
- Tarjetas de documento con fecha, conteo y papel texturizado sutil.

### Interaction Philosophy
Las acciones frecuentes deben responder con rapidez y claridad. Los cambios de modo son deliberados y con transición; las acciones de teclado son instantáneas. Los estados se expresan con microcopy breve y humano: "Guardado localmente" o "Modo enfoque activo".

### Animation
Usar transiciones de 160–220 ms con ease-out para botones, paneles y estados. El modo enfoque reduce chrome mediante opacidad y desplazamiento leve, sin animar el texto del editor. Respetar prefers-reduced-motion y evitar animaciones en atajos de teclado.

### Typography System
Comfortaa para toda la interfaz, según petición del usuario, con pesos 400/500 para controles y 600/700 para titulares. El área de escritura usa Comfortaa 400 con ancho de línea controlado, interlineado generoso y tamaño adaptable. Los metadatos usan versalitas simuladas, tracking amplio y tamaño pequeño.

### Brand Essence
Un editor de texto silencioso para pensar, escribir y terminar una idea sin interrupciones; diferente porque convierte la concentración en un espacio tangible y cálido.
Personality: sereno, preciso, alentador.

### Brand Voice
Los titulares son cortos y contemplativos; las CTA son verbos concretos, nunca grandilocuentes; el microcopy confirma sin interrumpir.
- Ejemplo de titular: "Haz sitio para la idea."
- Ejemplo de CTA: "Abrir un lienzo"

### Wordmark & Logo
Una marca gráfica sin texto: un punto terracota dentro de un marco abierto de cuatro trazos, como una ventana de enfoque o el punto de una letra. Se usará como símbolo en el encabezado y como favicon.

### Signature Brand Color
Terracotta Signal: #C96B4B, un terracota vivo pero doméstico que identifica las acciones de FocusWrite.

## Style Decisions

- El lienzo de escritura es siempre la hoja principal: railes, herramientas y estadísticas funcionan como marginalia de menor peso visual.
- Terracotta Signal `#C96B4B` se reserva para acciones primarias, estado de guardado/enfoque y el motivo del punto de marca.
- Las estadísticas y metadatos se presentan como anotaciones editoriales: etiquetas pequeñas con tracking, reglas finas y numerales protagonistas.
- Las superficies usan una textura de papel muy sutil y variaciones de marfil para evitar el efecto de panel SaaS plano.
