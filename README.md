# Rodrigo y Jhanet

Invitación de boda civil en Astro y TypeScript. La versión de demostración usa datos provisionales, una galería de una pareja ficticia y una vista previa local para las confirmaciones.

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
- Cambia las opciones de regalos en `gifts.methods`. Cada una tiene un titular y campos con la etiqueta, el número que se muestra y el valor que se copia. Puedes ocultarla con `enabled: false`. Sustituye los datos de muestra y actualiza `gifts.demo` al publicar datos confirmados.
- Cambia la fecha límite de confirmación en `rsvp.deadline`. Para activar WhatsApp, configura `rsvp.demo: false` y escribe el número confirmado en `rsvp.whatsapp`, incluido el código de país. WhatsApp abre el mensaje preparado para que el invitado pueda revisarlo y enviarlo.
- El archivo `boda-civil.ics` se genera durante la compilación con la fecha, el lugar y la duración configurada en `countdown.calendar.durationMinutes`. [Formato iCalendar](https://www.rfc-editor.org/rfc/rfc5545.html)
- Puedes cambiar u ocultar las fotos entre secciones en `interludes`.

## Cloudflare Pages

Usa `npm run build` como comando de compilación y `dist` como directorio de salida. Define `SITE_URL` con la URL pública definitiva para generar los enlaces absolutos de Open Graph. En el entorno de compilación de Cloudflare Pages también se usa `CF_PAGES_URL` si `SITE_URL` está vacío. La página incluye un meta robots y el encabezado HTTP `X-Robots-Tag` con la directiva `noindex`. [Configuración de compilación de Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/)

## Recursos de demostración

- El fondo de [orquídeas](public/fotos/orquideas.webp) se generó con ImageGen a partir de la segunda referencia y la indicación de recrear una fotografía vertical de orquídeas blancas y amaranto oliva, con mar desenfocado al atardecer y sin texto ni ornamentos incorporados.
- La sesión editorial original de ImageGen incluye seis tomas de la misma pareja ficticia en un jardín con arcos de piedra, olivos y flores blancas. Cinco se muestran en la galería y el paseo al atardecer se intercala antes de la confirmación. [Fotografías](public/fotos)
- ImageGen produjo las imágenes referenciales de un salón municipal con sillas de madera y orquídeas, y una recepción en un jardín con olivos, mesas en marfil y velas. [Fotografías de los lugares](public/fotos)
- La ilustración de vestimenta representa un vestido oliva y un terno oscuro en acuarela sobre fondo transparente. Se generó con ImageGen. [Ilustración](public/fotos/vestimenta-formal.webp)
- Para las fotos intercaladas y el cierre se usó la sesión original como referencia de la pareja. Las nuevas tomas generadas con ImageGen muestran un paseo junto a un olivo al atardecer y un abrazo junto a un muro de piedra. [Paseo](public/fotos/juntos-en-el-jardin.webp) · [Cierre](public/fotos/un-momento-juntos.webp)
- La música de fondo usa el MP3 de «Cásate Conmigo» de Silvestre Dangond y Nicky Jam proporcionado para la invitación. [Archivo de audio](public/audio/casate-conmigo.mp3)
- El instrumental original de la primera demostración sigue disponible como alternativa bajo CC0 1.0. [Vals de olivos](public/audio/vals-de-olivos.mp3) · [Licencia CC0](https://creativecommons.org/publicdomain/zero/1.0/)
- Cormorant Garamond y Pinyon Script se alojan localmente. Los paquetes Fontsource incluyen sus respectivas licencias SIL Open Font License.
