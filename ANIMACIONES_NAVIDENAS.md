# Animaciones y dirección visual navideña

Este documento describe los efectos originales implementados en **Noche de Magia — Amigo Secreto + Buffet**. Son recreaciones diseñadas para el producto, inspiradas en patrones públicos, **no copias literales del código de terceros**.

## Fuentes de referencia

- [33 Christmas Animations to Easily Add to Your Website — Dennis Persson (DEV)](https://dev.to/perssondennis/33-christmas-animations-to-easily-add-to-your-website-48l5)
- [Christmas UI Ideas — CodeMyUI](https://codemyui.com/tag/christmas/)
- [Snow-topped button — CodeMyUI](https://codemyui.com/christmas-button-with-some-snow-on-top/)
- [Responsive fairy lights — CodeMyUI](https://codemyui.com/responsive-multicoloured-xmas-fairy-lights/)

## Implementados

| Efecto | Ubicación | Archivos |
|---|---|---|
| Nieve ambiental ligera y controlable | `/` | `components/festive-atmosphere.*` |
| Guirnalda de luces verde, roja y dorada | `/` | `components/festive-atmosphere.*` |
| Tarjeta foil con inclinación 2.5D | `/` (preexistente) | `components/christmas-foil-card.*` |
| Aparición escalonada del título y botones | `/` | `components/festive-enhancements.css` |
| Brillo dorado del titular y botones con nieve | `/` | `components/festive-enhancements.css` |
| Tarjetas con microinteracciones y aparición al scroll | `/` | `components/festive-scroll-reveal.tsx` |
| Pequeña esfera navideña animada | `/` (zona de beneficios) | `components/festive-enhancements.css` |
| Estrellas del panel de llamada a la acción | `/` | `components/festive-enhancements.css` |
| Regalo rojo que se abre y libera confeti | `/participar` | `components/present-reveal.*` |
| Barra de preparación a rayas navideñas | `/organizar` | `components/organizer-festive.css` |

## Por qué no se insertaron todas las demos

Los catálogos reúnen decenas de alternativas y estilos repetidos: múltiples versiones de nieve, árbol, papá Noel, precargas y juegos. Incluirlos simultáneamente dificultaría leer los formularios, aumentaría el movimiento en pantalla y consumiría recursos sin mejorar la experiencia. Por eso cada patrón seleccionado tiene una función clara y respeta el diseño original.

## Decisiones de accesibilidad y rendimiento

- Nieve: interruptor real que la activa o desactiva; se pausa cuando el hero está fuera de pantalla o el documento oculto.
- Preferencia de movimiento reducido: detiene los movimientos ornamentales y la nieve.
- Sin Canvas ni Three.js nuevos y sin dependencias npm adicionales.
- Tarjeta foil: conserva sus controles de cursor, teclado, táctil y reducción de movimiento.
- Revelación del regalo: el nombre sigue siendo texto real, accesible y visible tras el clic.
- Indicador del organizador: representa pasos reales de la maqueta, no una falsa carga.

## Probar en tu PC (Windows)

```powershell
cd C:\Users\Marco\Desktop\amigo-secreto-buffet
git pull origin main
npm install
npm run dev
```

Abrir las rutas:

- http://localhost:3000 — luces, nieve, tarjeta foil, botones, esfera y entradas de sección.
- http://localhost:3000/participar — botón **Descubrir mi amigo secreto**, apertura del regalo y confeti; prueba también **Ocultar resultado**.
- http://localhost:3000/organizar — cambia datos, agrega participantes y haz clic en **Previsualizar configuración** para comprobar la barra rayada.

Después, detener el servidor con `Ctrl + C` y ejecutar `npm run build` para comprobar la compilación.

**Estado:** los cambios están subidos al repositorio. Las pruebas en tu dispositivo y la ejecución satisfactoria de CI deben comprobarse antes de publicar el proyecto.

## Ideas opcionales para una siguiente iteración

- Una presentación de invitación con sobre desplegable para el enlace individual, solo cuando exista el flujo real de invitados.
- Un árbol interactivo de confirmaciones, solo cuando tengamos participación persistida.
- Un efecto final de celebración cuando el reparto del buffet y las asignaciones se hayan completado de verdad.

No usar juegos, precargadores prolongados ni nieve global sobre formularios.
