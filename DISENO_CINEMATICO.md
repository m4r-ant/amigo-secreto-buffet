# Estilo cinematográfico — Noche de Magia

El diseño adapta una referencia de agencia creativa a nuestra aplicación navideña. **No cambia el nombre ni migra Next.js a Vite**: ya utilizamos React, TypeScript y Tailwind CSS.

## Elementos implementados

- **Video fijo en las tres rutas** con el recurso facilitado. No se reproduce automáticamente. El mouse controla su línea de tiempo con sensibilidad 0.8; las búsquedas se serializan para no saturar el decodificador. Si falla la fuente externa aparece un fondo degradado.
- **Fuentes Helvetica Now** cargadas en el layout con los enlaces indicados. No existe index.html en Next.js App Router. Cuerpo con --font-body y logo con --font-heading.
- **Navegación** fija, enlaces separados por comas en escritorio, acceso a organizar y menú móvil con barras que se transforman en una X.
- **Portada** con presentación desenfocada, texto progresivo y cinco botones tipo píldora. Los botones aparecen a los 400ms independientemente del efecto de escritura.
- **Organizar y Participar** comparten video, encabezado, transparencias y controles sin borrar los formularios.
- **Tarjeta navideña foil 2.5D** y regalo revelable conservados.
- **Movimiento reducido**: el video no se muestra, el texto aparece completo y las animaciones se detienen.

## Probar en Windows

1. Desde la carpeta del proyecto ejecuta git pull origin main y npm run dev.
2. Abre http://localhost:3000, http://localhost:3000/organizar y http://localhost:3000/participar.
3. Mueve horizontalmente el mouse en la portada para desplazar los fotogramas del video, cuando haya cargado y el servidor externo permita seek.
4. Prueba los enlaces, el botón de copiar, el menú móvil y Esc.
5. En Organizar modifica fecha, presupuesto, participantes y vista previa.
6. En Participar descubre el regalo, confirma el buffet y edita los deseos.
7. Comprueba npm run build.

La web sigue siendo una maqueta interactiva: no hay sorteos reales ni datos persistentes. El video y las tipografías son externos y tienen alternativas visuales cuando fallan.

## Edición Obsidiana — refinamiento visual

La tarjeta del hero usa un fondo oscuro de obsidiana con marcos y un regalo geométrico grabado en color champán. Se conserva el efecto interactivo 2.5D y los controles de reproducción/restablecimiento, ahora unificados con la paleta. Las cinco opciones de la portada se agrupan en dos llamadas a la acción destacadas y tres enlaces secundarios discretos. En móvil, las acciones principales se apilan para mejorar la lectura y las áreas táctiles.
