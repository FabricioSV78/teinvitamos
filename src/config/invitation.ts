type PaymentMethod = {
  holder: string;
  enabled?: boolean;
  fields: { label: string; value: string; copyValue: string }[];
};

const couple = { first: 'Rodrigo', second: 'Jhanet' };
const announcement = '¡Nos casamos!';

export const names = `${couple.first} & ${couple.second}`;
export const initials = [couple.first.charAt(0), couple.second.charAt(0)];

export const invitation = {
  couple,
  event: {
    date: '2027-01-22T15:30:00-05:00',
    timeZone: 'America/Lima',
  },
  sections: {
    welcome: true,
    cover: true,
    dedication: true,
    countdown: true,
    ceremony: true,
    reception: true,
    gallery: false,
    dress: true,
    gifts: true,
    rsvp: true,
    closing: true,
  },
  welcome: {
    label: 'Invitación de boda',
    button: 'Abrir invitación',
  },
  cover: {
    announcement,
    photo: {
      src: '/fotos/orquideas.webp',
      srcset: '/fotos/orquideas-560.webp 560w, /fotos/orquideas.webp 1060w',
      width: 1060,
      height: 1484,
    },
    portrait: {
      src: '/fotos/portada.webp',
      srcset: '/fotos/portada-768.webp 768w, /fotos/portada.webp 1200w',
      width: 1200,
      height: 800,
      alt: 'La pareja sonríe con gafas de sol frente a una fachada de piedra.',
    },
    scrollLabel: 'Continuar leyendo',
  },
  dedication: {
    text: 'Después de tantos momentos compartidos, queremos celebrar un nuevo capítulo de nuestra historia contigo.',
  },
  countdown: {
    title: 'Nos vemos en…',
    units: ['Días', 'Horas', 'Minutos', 'Segundos'],
    finished: 'Llegó el día de nuestra boda.',
    calendar: {
      label: 'Agregar al calendario',
      title: `Boda civil de ${names}`,
      durationMinutes: 60,
    },
  },
  interludes: {
    afterCountdown: {
      enabled: false,
      photo: { src: '/fotos/juntos-en-el-jardin.webp', width: 960, height: 640, alt: 'Los novios caminan juntos por un jardín de olivos y flores blancas.' },
      caption: 'De la mano, como hasta hoy.',
    },
    beforeRsvp: {
      enabled: false,
      photo: { src: '/fotos/atardecer.webp', width: 508, height: 508, alt: 'Los novios contemplan el atardecer bajo un arco florido.' },
    },
  },
  ceremony: {
    title: 'Ceremonia civil',
    introduction: 'Acompáñennos a dar el sí.',
    venue: 'Municipalidad Metropolitana de Lima',
    detail: 'Sede Jesús María',
    address: 'Av. 6 de Agosto 856',
    district: 'Jesús María, Lima',
    maps: 'https://www.google.com/maps/search/?api=1&query=Avenida%206%20de%20Agosto%20856%2C%20Jes%C3%BAs%20Mar%C3%ADa%2C%20Lima',
    photo: {
      src: '/fotos/ceremonia-referencial.webp', width: 1200, height: 800,
      alt: 'Patio con arcos, jardines y una fuente azul.',
      credit: 'Imagen referencial',
    },
  },
  reception: {
    title: 'Recepción',
    introduction: 'Después de la ceremonia, brindemos juntos.',
    date: '2027-01-22T18:00:00-05:00',
    venue: 'Salón de Espejos del Reserclub',
    detail: '',
    address: 'Calle Diego Medina 395',
    district: 'Pueblo Libre',
    maps: 'https://www.google.com/maps/search/?api=1&query=Calle%20Diego%20Medina%20395%2C%20Pueblo%20Libre%2C%20Lima',
    note: '',
    photo: {
      src: '/fotos/recepcion-referencial.webp', width: 1200, height: 800,
      alt: 'Salón de recepción con manteles marfil, flores blancas, velas y lámparas doradas.',
      credit: 'Imagen referencial',
    },
  },
  locationButton: 'Cómo llegar',
  newTab: 'abre en una pestaña nueva',
  gallery: {
    label: 'Nuestros recuerdos',
    title: 'Instantes contigo',
    expand: 'Ampliar foto',
    dialogTitle: 'Galería ampliada',
    close: 'Cerrar galería',
    previous: 'Foto anterior',
    next: 'Foto siguiente',
    photos: [
      { src: '/fotos/bajo-el-arco.webp', alt: 'La pareja junta bajo un arco de piedra.' },
      { src: '/fotos/paseo.webp', alt: 'La pareja camina de la mano por un jardín.' },
      { src: '/fotos/anillos.webp', alt: 'Las manos de la pareja con sus anillos y orquídeas blancas.' },
      { src: '/fotos/risas.webp', alt: 'La pareja ríe bajo las ramas de un olivo.' },
      { src: '/fotos/abrazo.webp', alt: 'La pareja se abraza entre flores blancas.' },
    ],
  },
  dress: {
    label: 'Código de vestimenta',
    title: 'Elegante',
    text: 'Les sugerimos un atuendo formal en tonos naturales para acompañarnos.',
    attire: {
      src: '/fotos/vestimenta-formal.webp', width: 640, height: 426,
      alt: 'Ilustración de un vestido de noche verde oliva y un terno oscuro con corbata.',
      ladies: { label: 'Damas', text: 'Vestido' },
      gentlemen: { label: 'Caballeros', text: 'Terno, camisa y zapatos formales.' },
    },
    paletteLabel: 'Colores sugeridos',
    palette: [
      { name: 'Oliva', color: '#60654C' },
      { name: 'Salvia', color: '#889077' },
      { name: 'Piedra', color: '#A19883' },
      { name: 'Arena', color: '#C4AA87' },
    ],
    reservedLabel: 'Reservados para la novia',
    reserved: [
      { name: 'Blanco', color: '#FFFFFF' },
      { name: 'Marfil', color: '#F6F0E4' },
    ],
  },
  gifts: {
    title: 'Nuestra luna de miel',
    text: [
      'El mejor regalo para nosotros es contar con tu presencia en este día tan importante.',
      'Si deseas tener un detalle con nosotros, nos encantaría que nos ayudaras a hacer realidad nuestra luna de miel soñada.',
    ],
    thanks: 'Gracias por ser parte de nuestra historia.',
    demo: false,
    demoNote: 'Datos ficticios de demostración. Los números de ejemplo están inhabilitados para pagos.',
    holderLabel: 'A nombre de',
    methods: [
      {
        holder: 'Jhanet Arana',
        fields: [{ label: 'Yape', value: '943 631 988', copyValue: '943631988' }],
      },
      {
        holder: 'Jhanet Arana',
        fields: [
          { label: 'Cuenta BCP en soles', value: '19107948828017', copyValue: '19107948828017' },
          { label: 'Cuenta interbancaria (CCI)', value: '00219110794882801756', copyValue: '00219110794882801756' },
        ],
      },
    ] as PaymentMethod[],
    copy: 'Copiar',
    copied: 'Dato copiado.',
    copyFailed: 'Puedes seleccionar y copiar el dato manualmente.',
  },
  rsvp: {
    title: 'Confirmar asistencia',
    text: 'Cuéntanos si podrás acompañarnos ese día.',
    deadline: '2026-12-20T23:59:00-05:00',
    deadlineLabel: 'Confirma hasta el',
    demo: false,
    whatsapp: '51943631988',
    nameLabel: 'Nombre completo',
    attendanceLabel: '¿Podrás acompañarnos?',
    yes: 'Sí, allí estaré',
    no: 'No podré asistir',
    messageLabel: 'Mensaje para los novios (opcional)',
    submitLabel: 'Confirmar por WhatsApp',
    demoSubmitLabel: 'Previsualizar mensaje',
    demoNote: 'Modo de demostración. El mensaje se previsualiza aquí.',
    previewTitle: 'Vista previa de WhatsApp',
    previewClose: 'Cerrar vista previa',
    unavailable: 'La confirmación por WhatsApp estará disponible próximamente.',
    noScript: 'Activa JavaScript para usar el formulario.',
    message: {
      greeting: `Hola, ${couple.first} y ${couple.second}.`,
      heading: 'Confirmación de asistencia',
      name: 'Nombre',
      attendance: 'Asistencia',
      yes: 'Sí',
      no: 'No',
      note: 'Mensaje',
    },
  },
  closing: {
    label: 'Gracias por acompañarnos',
    text: 'Cuando recordemos este día, también recordaremos la alegría de haberlos tenido cerca.',
    photo: { src: '/fotos/final.webp', width: 1440, height: 960, alt: 'La pareja sonríe en un jardín al atardecer.' },
  },
  music: {
    enabled: true,
    src: '/audio/bailando-bachata.mp3',
    title: 'Bailando Bachata · Chayanne',
    play: 'Activar música',
    pause: 'Pausar música',
    error: 'No se pudo reproducir la música. Inténtalo de nuevo.',
  },
  sharing: {
    title: `${names} · ${announcement}`,
    description: 'Acompáñanos a celebrar uno de los días más especiales de nuestras vidas.',
    image: '/fotos/compartir-boda.jpg',
    imageAlt: `Invitación de ${names} en papel marfil, con orquídeas y anillos de boda.`,
  },
};

const locale = 'es-PE';
const timeZone = invitation.event.timeZone;
const dateFormatter = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone });
const timeFormatter = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone });

export function formatDate(date: string) {
  return dateFormatter.format(new Date(date)).toLocaleLowerCase(locale);
}

export const fullDate = formatDate(invitation.event.date);
const eventDate = new Date(invitation.event.date);
export const eventWeekday = new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone }).format(eventDate);
export const eventNumericDate = new Intl.DateTimeFormat(locale, {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone,
}).formatToParts(eventDate)
  .filter(({ type }) => type !== 'literal')
  .map(({ value }) => value)
  .join(' · ');

export function eventTime(date: string) {
  return timeFormatter.format(new Date(date));
}
