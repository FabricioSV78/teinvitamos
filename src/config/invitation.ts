type PaymentMethod = {
  label: string;
  kind: 'wallet' | 'bank';
  holder: string;
  institution?: string;
  enabled?: boolean;
  fields: { label: string; value: string; copyValue: string }[];
};

const couple = { first: 'Rodrigo', second: 'Jhanet' };

export const names = `${couple.first} y ${couple.second}`;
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
    gallery: true,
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
    announcement: '¡Nos casamos!',
    photo: {
      src: '/fotos/orquideas.webp',
      srcset: '/fotos/orquideas-560.webp 560w, /fotos/orquideas.webp 1060w',
      width: 1060,
      height: 1484,
    },
    portrait: {
      src: '/fotos/risas.webp',
      width: 508,
      height: 508,
      alt: 'Rodrigo y Jhanet ríen juntos bajo las ramas de un olivo.',
    },
    scrollLabel: 'Continuar leyendo',
  },
  dedication: {
    label: 'Con mucho cariño',
    title: 'El comienzo de nuestro para siempre',
    text: 'Hay momentos que se vuelven inolvidables cuando los compartimos con quienes más queremos. Nos hará muy felices que nos acompañen a dar el sí y a celebrar el comienzo de esta nueva etapa.',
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
      enabled: true,
      photo: { src: '/fotos/juntos-en-el-jardin.webp', width: 960, height: 640, alt: 'Los novios caminan juntos por un jardín de olivos y flores blancas.' },
      caption: 'De la mano, como hasta hoy.',
    },
    beforeRsvp: {
      enabled: true,
      photo: { src: '/fotos/atardecer.webp', width: 508, height: 508, alt: 'Los novios contemplan el atardecer bajo un arco florido.' },
    },
  },
  ceremony: {
    title: 'Ceremonia civil',
    introduction: 'Acompáñennos a dar el sí.',
    venue: 'Municipalidad de Lima',
    detail: 'Sede Jesús María',
    address: 'Av. 6 de Agosto 856',
    district: 'Jesús María, Lima',
    maps: 'https://www.google.com/maps/search/?api=1&query=Avenida%206%20de%20Agosto%20856%2C%20Jes%C3%BAs%20Mar%C3%ADa%2C%20Lima',
    photo: {
      src: '/fotos/ceremonia-referencial.webp', width: 900, height: 600,
      alt: 'Salón civil con sillas de madera, luz natural y flores blancas.',
      credit: 'Imagen referencial',
    },
  },
  reception: {
    title: 'Recepción',
    introduction: 'Después de la ceremonia, brindemos juntos.',
    date: '2027-01-22T18:00:00-05:00',
    venue: 'Casa Olivo',
    detail: '',
    address: 'Av. San Felipe 520',
    district: 'Jesús María, Lima',
    maps: 'https://www.google.com/maps/search/?api=1&query=Avenida%20San%20Felipe%20520%2C%20Jes%C3%BAs%20Mar%C3%ADa%2C%20Lima',
    note: 'Ubicación de demostración',
    photo: {
      src: '/fotos/recepcion-referencial.webp', width: 900, height: 600,
      alt: 'Mesas de recepción con manteles marfil, velas y arreglos blancos en un jardín.',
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
      ladies: { label: 'Damas', text: 'Vestido largo o midi elegante.' },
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
    title: 'Un detalle con cariño',
    text: 'Celebrar juntos es nuestro mejor regalo. Si desean tener un detalle, lo recibiremos con mucho cariño.',
    demo: true,
    demoNote: 'Datos ficticios de demostración. Los números de ejemplo están inhabilitados para pagos.',
    holderLabel: 'Titular',
    methods: [
      {
        label: 'Yape',
        kind: 'wallet',
        holder: 'Jhanet Ejemplo',
        fields: [{ label: 'Teléfono', value: '000 000 000', copyValue: '000000000' }],
      },
      {
        label: 'Plin',
        kind: 'wallet',
        holder: 'Rodrigo Ejemplo',
        fields: [{ label: 'Teléfono', value: '000 000 001', copyValue: '000000001' }],
      },
      {
        label: 'Cuenta bancaria',
        kind: 'bank',
        holder: 'Rodrigo Ejemplo',
        institution: 'Banco de ejemplo',
        fields: [
          { label: 'Cuenta en soles', value: '000-0000000000-0', copyValue: '00000000000000' },
          { label: 'CCI', value: '000-000-000000000000-00', copyValue: '00000000000000000000' },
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
    deadline: '2027-01-15T23:59:00-05:00',
    deadlineLabel: 'Confirma hasta el',
    demo: true,
    whatsapp: '',
    maxGuests: 8,
    nameLabel: 'Nombre completo',
    attendanceLabel: '¿Podrás acompañarnos?',
    yes: 'Sí, allí estaré',
    no: 'No podré asistir',
    companionsLabel: 'Acompañantes',
    removeCompanion: 'Quitar acompañante',
    addCompanion: 'Agregar acompañante',
    messageLabel: 'Mensaje para los novios (opcional)',
    submitLabel: 'Confirmar por WhatsApp',
    demoSubmitLabel: 'Previsualizar mensaje',
    demoNote: 'Modo de demostración. El mensaje se previsualiza aquí.',
    previewTitle: 'Vista previa de WhatsApp',
    previewClose: 'Cerrar vista previa',
    unavailable: 'La confirmación por WhatsApp estará disponible próximamente.',
    noScript: 'Activa JavaScript para usar el formulario.',
    message: {
      greeting: `Hola, ${names}.`,
      heading: 'Confirmación de asistencia',
      name: 'Nombre',
      attendance: 'Asistencia',
      yes: 'Sí',
      no: 'No',
      total: 'Total de asistentes',
      note: 'Mensaje',
    },
  },
  closing: {
    label: 'Gracias por acompañarnos',
    text: 'Cuando recordemos este día, también recordaremos la alegría de haberlos tenido cerca.',
    photo: { src: '/fotos/un-momento-juntos.webp', width: 960, height: 640, alt: 'Los novios se abrazan al atardecer junto a un muro de piedra.' },
  },
  music: {
    enabled: true,
    src: '/audio/casate-conmigo.mp3',
    title: 'Cásate Conmigo · Silvestre Dangond y Nicky Jam',
    play: 'Activar música',
    pause: 'Pausar música',
    error: 'No se pudo reproducir la música. Inténtalo de nuevo.',
  },
  sharing: {
    title: `${names} · Boda civil`,
    description: 'Acompáñanos a celebrar nuestra boda civil.',
    image: '/fotos/compartir.jpg',
    imageAlt: 'Orquídeas blancas y follaje verde frente al mar.',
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

export function eventTime(date: string) {
  return timeFormatter.format(new Date(date));
}
