# Guía para ejecutar y probar el proyecto en Windows

Este documento describe cómo instalar y probar **Noche de Magia — Amigo Secreto + Buffet** en un PC con Windows.

> **Estado actual:** es una maqueta interactiva. No hay base de datos, autenticación, sorteos reales ni guardado persistente. Las asignaciones y participantes son datos de ejemplo.

## 1. Preparación

Instala:

- **Node.js 20.9 o superior**: https://nodejs.org/
- **Git para Windows**: https://git-scm.com/downloads/win
- Opcional: **Visual Studio Code**: https://code.visualstudio.com/

Abre PowerShell o la terminal de VS Code y comprueba:

```powershell
node -v
npm -v
git --version
```

Si alguno no se reconoce, termina la instalación, cierra y vuelve a abrir la terminal.

## 2. Descargar desde GitHub

En la carpeta donde quieras guardar el proyecto:

```powershell
git clone https://github.com/m4r-ant/amigo-secreto-buffet.git
cd amigo-secreto-buffet
```

Si ya lo habías clonado, **no vuelvas a clonar**. Entra a la carpeta existente y actualiza los archivos:

```powershell
cd amigo-secreto-buffet
git pull origin main
```

Si tienes cambios locales sin guardar, revísalos antes de `git pull` para evitar conflictos.

## 3. Instalar dependencias

```powershell
npm install
```

Se instalarán Next.js, React, TypeScript, Tailwind CSS y Lucide React.

## 4. Iniciar la aplicación

```powershell
npm run dev
```

Abre en tu navegador:

**http://localhost:3000**

Si el puerto 3000 estuviera ocupado, Next.js podría elegir otro y lo mostrará en la terminal. Utiliza la URL indicada allí.

Para detener la ejecución presiona **Ctrl + C** en la terminal.

## 5. Comprobar pantallas

| URL local | Qué debe aparecer |
| --- | --- |
| http://localhost:3000 | Portada navideña, navegación y tarjeta foil interactiva |
| http://localhost:3000/participar | Panel demostrativo del participante |
| http://localhost:3000/organizar | Configuración demostrativa del organizador |

## 6. Pruebas manuales de la animación

En la portada:

1. **Ratón:** mueve el cursor sobre la tarjeta, primero al borde izquierdo y después al derecho. La inclinación, el reflejo y la sombra deben cambiar.
2. **Salida:** saca el cursor de la tarjeta; debe regresar a reposo.
3. **Controles:** pulsa **Reproducir** para iniciar la demostración de aproximadamente 5.2 segundos, **Pausar** para detenerla, **Reanudar** y **Reiniciar**.
4. **Teclado:** usa `Tab` hasta enfocar la tarjeta; pulsa las flechas para inclinarla, `Home` o `Escape` para restablecerla, y `Enter` o `Espacio` para reproducir.
5. **Móvil o tablet reales:** arrastra horizontalmente sobre la tarjeta; suelta para restaurarla. Comprueba también que el desplazamiento vertical de la página siga funcionando.
6. **Movimiento reducido:** habilita la preferencia de reducir animaciones en Windows y verifica que la tarjeta permanezca estática.
7. **Responsive:** prueba distintos anchos en las herramientas de desarrollador del navegador; verifica que los botones, textos y tarjetas no queden cortados.

La demostración requiere que la tarjeta y el navegador estén visibles. No se utilizan resultados privados ni datos reales.

## Compilación lenta en Windows (Next.js 15)

Desde el 30 de noviembre de 2026, `npm run dev` usa **Turbopack**, el compilador optimizado de Next.js 15. En caso de problemas, puedes volver al compilador anterior con `npm run dev:webpack`.

Si ves `✓ Ready` seguido de `○ Compiling /organizar ...`, el servidor ya arrancó: Next.js compila la página cuando la visitas por primera vez. Eso no constituye un error por sí solo.

Si la página no responde, detén el servidor con `Ctrl + C`. En PowerShell, ejecuta:

```powershell
# Desde la raíz del proyecto
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm run dev
```

En otra terminal verifica la respuesta:

```powershell
curl.exe -I http://localhost:3000/organizar
```

- Si recibes **HTTP/1.1 200 OK** o un estado HTTP correcto, el servidor responde.
- Si el comando tampoco responde, revisa el mensaje completo de la terminal de Next.js y prueba `npm run dev:webpack`.
- Si `npm run build` funciona y `npm run dev` no, el problema está en el flujo de desarrollo local, no necesariamente en el código de la ruta.
- Defender y otros antivirus pueden ralentizar la lectura y compilación en Windows. No desactives la protección general del equipo.

Puedes verificar también el uso de memoria del proceso y ejecutar `node -v`. Comparte el error de consola o el resultado de `curl.exe` para identificar dónde se interrumpe.

## 7. Compilar para producción (opcional)

Detén el servidor de desarrollo y ejecuta:

```powershell
npm run build
```

Si la compilación informa errores, copia el mensaje completo para corregirlos antes del despliegue. Que el servidor de desarrollo arranque **no garantiza** que la compilación de producción sea correcta.

Si compila correctamente:

```powershell
npm run start
```

## 8. Problemas frecuentes

**`node` o `npm` no se reconoce:** instala Node.js y abre una terminal nueva. Confirma con `node -v`.

**PowerShell bloquea `npm.ps1`:** ejecuta `npm.cmd install` y `npm.cmd run dev`, o usa una terminal CMD. No necesitas desactivar la política de seguridad de PowerShell.

**`git` no se reconoce:** instala Git para Windows y abre una terminal nueva.

**La página no abre:** confirma que `npm run dev` siga ejecutándose, inspecciona los errores de la terminal y usa la dirección local que Next.js muestre.

**La tarjeta aparece sin imagen:** comprueba que exista `public/images/christmas-foil-art.svg`; revisa errores en la consola y en la pestaña Red del navegador.

**No se reflejan cambios:** detén el servidor, ejecuta `git pull origin main` dentro de tu clon, vuelve a instalar dependencias si cambiaron y reinicia.

## Repositorio

https://github.com/m4r-ant/amigo-secreto-buffet

Esta guía documenta cómo probar el proyecto; no equivale a una validación automática de compilación o compatibilidad en dispositivos reales.
