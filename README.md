# Rodrigo y Jhanet

Invitación de boda civil en Astro y TypeScript. Incluye una galería de una pareja ficticia y confirmación de asistencia por WhatsApp.

## Vista previa local

Requiere Node.js 22.16 o superior.

```sh
npm ci
npm run dev
```

Para revisar la salida estática, ejecuta `npm run check`, `npm run build` y `npm run preview`.

## Personalización

Edita [src/config/invitation.ts](src/config/invitation.ts) para cambiar nombres, fecha, horarios, lugares, enlaces, textos, fotografías, música y opciones de confirmación. Las fechas usan el desplazamiento horario de Lima (`-05:00`). Cada entrada de `sections` controla la visibilidad de una sección.

- Coloca las fotos y el audio en `public/fotos` y `public/audio`. Actualiza las rutas y dimensiones en la configuración cuando corresponda. La imagen de vista previa para compartir es un JPEG de 1200 × 630.
- Cambia las opciones de regalos en `gifts.methods`. Cada una tiene un titular y campos con la etiqueta, el número que se muestra y el valor que se copia. Puedes ocultarla con `enabled: false`. Usa `gifts.demo` para marcar datos de ejemplo.
- Cambia la fecha límite de confirmación en `rsvp.deadline`. Para activar WhatsApp, configura `rsvp.demo: false` y escribe el número confirmado en `rsvp.whatsapp`, incluido el código de país. WhatsApp abre el mensaje preparado para que el invitado pueda revisarlo y enviarlo.
- El archivo `boda-civil.ics` se genera durante la compilación con la fecha, el lugar y la duración configurada en `countdown.calendar.durationMinutes`. [Formato iCalendar](https://www.rfc-editor.org/rfc/rfc5545.html)
- Puedes cambiar u ocultar las fotos entre secciones en `interludes`.

## Cloudflare Pages

La invitación se compila como un sitio estático. Puedes elegir una integración con GitHub para desplegar los cambios de `main`, o hacer una carga directa del sitio compilado desde tu computadora. Si eliges carga directa y después quieres conectar GitHub, tendrás que crear otro proyecto de Pages. [Opciones de despliegue de Pages](https://developers.cloudflare.com/pages/get-started/direct-upload/)

### Despliegue con GitHub

1. Abre **Workers & Pages → Create application** en el panel de Cloudflare. Entra a **Pages → Import an existing Git repository** y selecciona el repositorio de la invitación. [Integración con GitHub](https://developers.cloudflare.com/pages/get-started/git-integration/)
2. Selecciona `main` como rama de producción y **Astro** como preset. Usa `npm run build` como comando y `dist` como directorio de salida. Deja la raíz vacía para usar la raíz del repositorio. La versión de Node está fijada en `.node-version`. [Configuración de compilación](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Entorno de compilación](https://developers.cloudflare.com/pages/configuration/build-image/)
3. Selecciona **Save and Deploy**. Cloudflare proporciona la URL de producción y recompila con los siguientes cambios enviados a `main`. Si usas un dominio propio, configura `SITE_URL` con su URL HTTPS en **Settings → Variables and Secrets** y vuelve a desplegar para actualizar la vista previa al compartir. Sin esa variable, la compilación usa `CF_PAGES_URL`. [Variables de compilación](https://developers.cloudflare.com/pages/configuration/build-configuration/#environment-variables)

### Carga directa

1. En **Workers & Pages → Create application**, continúa a **Pages** y elige **Drag and drop your files**.
2. Usa el nombre `invitacion-rodrigo-jhanet` y sube `invitacion-cloudflare-pages.zip`. El ZIP contiene el sitio compilado con `https://invitacion-rodrigo-jhanet.pages.dev` como URL para compartir.
3. Pulsa **Deploy site**. Si Cloudflare asigna otro subdominio o conectas un dominio propio, recompila con la URL HTTPS exacta antes de compartir el enlace. Para actualizar una carga directa, abre el mismo proyecto y selecciona **Create a new deployment**. [Carga directa en Pages](https://developers.cloudflare.com/pages/get-started/direct-upload/#drag-and-drop)

Para regenerar el ZIP desde PowerShell, ejecuta lo siguiente en la raíz del proyecto. En una copia nueva, instala primero las dependencias con `npm.cmd ci`.

```powershell
$env:SITE_URL = 'https://invitacion-rodrigo-jhanet.pages.dev'
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'La compilación falló.' }
Compress-Archive -Path .\dist\* -DestinationPath .\invitacion-cloudflare-pages.zip -Force
```

La compilación incluye la directiva `noindex`. Para probar la confirmación con una vista previa local, configura `rsvp.demo: true`. Pages aplica los encabezados del archivo `_headers` incluido en el sitio compilado. [Encabezados en Pages](https://developers.cloudflare.com/pages/configuration/headers/)

## Recursos de demostración

- El fondo de [orquídeas](public/fotos/orquideas.webp) se generó con ImageGen a partir de la segunda referencia y la indicación de recrear una fotografía vertical de orquídeas blancas y amaranto oliva, con mar desenfocado al atardecer y sin texto ni ornamentos incorporados.
- La sesión editorial original de ImageGen incluye seis tomas de la misma pareja ficticia en un jardín con arcos de piedra, olivos y flores blancas. Cinco se muestran en la galería y el paseo al atardecer se intercala antes de la confirmación. [Fotografías](public/fotos)
- ImageGen produjo las imágenes referenciales de un salón municipal con sillas de madera y orquídeas, y una recepción en un jardín con olivos, mesas en marfil y velas. [Fotografías de los lugares](public/fotos)
- La ilustración de vestimenta representa un vestido oliva y un terno oscuro en acuarela sobre fondo transparente. Se generó con ImageGen. [Ilustración](public/fotos/vestimenta-formal.webp)
- Para las fotos intercaladas y el cierre se usó la sesión original como referencia de la pareja. Las nuevas tomas generadas con ImageGen muestran un paseo junto a un olivo al atardecer y un abrazo junto a un muro de piedra. [Paseo](public/fotos/juntos-en-el-jardin.webp) · [Cierre](public/fotos/un-momento-juntos.webp)
- La música de fondo usa el MP3 de «Cásate Conmigo» de Silvestre Dangond y Nicky Jam proporcionado para la invitación. [Archivo de audio](public/audio/casate-conmigo.mp3)
- El instrumental original de la primera demostración sigue disponible como alternativa bajo CC0 1.0. [Vals de olivos](public/audio/vals-de-olivos.mp3) · [Licencia CC0](https://creativecommons.org/publicdomain/zero/1.0/)
- Cormorant Garamond y Pinyon Script se alojan localmente. Los paquetes Fontsource incluyen sus respectivas licencias SIL Open Font License.
