# 🎄 Amigo Secreto + Buffet

**Estilo cinematográfico:** [guía de diseño y pruebas](./DISENO_CINEMATICO.md).

Aplicación web para organizar un intercambio de regalos navideños y distribuir los aportes de un buffet entre los participantes.

## Estado

**Demo funcional de organización.** En el navegador puedes editar la lista de invitados, generar un sorteo uno a uno sin autoasignaciones y repartir los platos de ejemplo. Usa nombres ficticios: el organizador puede consultar todas las asignaciones y la sesión se pierde al recargar.

## Alcance previsto

- **Invitaciones:** el organizador crea un evento y comparte un enlace con los participantes.
- **Amigo secreto:** sorteo uno a uno, sin asignarse a sí mismo y con asignaciones confidenciales.
- **Lista de deseos:** cada participante indica qué quiere recibir, sus preferencias y enlaces opcionales.
- **Buffet:** asignación de alimentos/platos, cantidades, cupos, restricciones y confirmaciones.
- **Panel organizador:** participantes, estado de inscripción, confirmaciones y progreso.

## Diseño técnico previsto

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Lucide React para iconografía
- PostgreSQL y autenticación segura (fase posterior)

**Importante:** los sorteos definitivos se ejecutarán en el servidor. Nunca se publicarán en HTML, JavaScript del cliente ni en un repositorio las asignaciones privadas de personas reales.

## Diseño y animaciones navideñas

Consulta [ANIMACIONES_NAVIDENAS.md](./ANIMACIONES_NAVIDENAS.md) para conocer los efectos integrados, sus fuentes de inspiración y cómo probarlos.

## Guía detallada para Windows

Consulta [GUIA_PRUEBAS_WINDOWS.md](./GUIA_PRUEBAS_WINDOWS.md) para instalar, ejecutar y probar la animación interactiva paso a paso.

## Ejecutar localmente

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Rutas

- `/` — página principal navideña
- `/participar` — prototipo de experiencia del participante
- `/organizar` — configuración y sorteo de prueba con reparto del buffet

## Probar la demo

1. Abre `/organizar`, cambia el presupuesto y edita los invitados.
2. Genera un sorteo con dos o más invitados y despliega las parejas. Cada invitado debe aparecer una vez como destinatario.
3. Revisa el reparto del buffet. Si cambias la lista de invitados, genera un sorteo nuevo.

Ejecuta `node --test tests/event-draw.test.mjs` para probar las reglas del sorteo.

## Próximos pasos

1. Validar diseño y navegación responsive.
2. Definir las reglas de reparto, presupuesto y excepciones del sorteo.
3. Modelar eventos, participantes, preferencias, regalos y buffet.
4. Implementar autenticación, permisos y almacenamiento persistente.
5. Incorporar sorteos seguros y notificaciones.

## Seguridad

No agregar datos personales reales ni secretos al código o a la maqueta. Configurar variables sensibles en el entorno y usar controles de acceso por participante antes de habilitar sorteos reales.
