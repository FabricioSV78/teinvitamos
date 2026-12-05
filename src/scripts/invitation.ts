import type { invitation } from '../config/invitation';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const music = document.querySelector<HTMLAudioElement>('#wedding-music');
const musicButton = document.querySelector<HTMLButtonElement>('#music-control');
const musicStatus = document.querySelector('#music-status');

async function playMusic() {
  if (!music) return;
  try {
    await music.play();
    if (musicStatus) musicStatus.textContent = '';
  } catch {
    if (musicStatus) musicStatus.textContent = musicButton?.dataset.error ?? '';
  }
}

if (music && musicButton) {
  const updateMusic = () => {
    const playing = !music.paused;
    const label = playing ? musicButton.dataset.pause : musicButton.dataset.play;
    if (label) {
      musicButton.setAttribute('aria-label', label);
      musicButton.title = label;
    }
    musicButton.querySelector('[data-music-play]')?.toggleAttribute('hidden', playing);
    musicButton.querySelector('[data-music-pause]')?.toggleAttribute('hidden', !playing);
  };

  musicButton.hidden = false;
  music.addEventListener('play', updateMusic);
  music.addEventListener('pause', updateMusic);
  musicButton.addEventListener('click', () => {
    if (music.paused) void playMusic();
    else music.pause();
  });
}

const welcome = document.querySelector<HTMLDialogElement>('#bienvenida');
const openButton = welcome?.querySelector<HTMLButtonElement>('[data-open-invitation]');

if (welcome && openButton && !location.hash) {
  const root = document.documentElement;
  const cover = document.querySelector('#portada');
  const finishOpening = () => {
    welcome.close();
    const target = document.querySelector<HTMLElement>('#titulo-invitacion, #invitacion:not(:has(.cover))');
    target?.focus({ preventScroll: true });
  };
  const openInvitation = (withMusic: boolean) => {
    if (welcome.classList.contains('is-opening')) return;
    if (withMusic) void playMusic();
    const animateOpening = !reducedMotion.matches;
    welcome.classList.add('is-opening');
    if (animateOpening) cover?.classList.add('is-entering');
    root.classList.remove('invitation-locked');
    if (!animateOpening) finishOpening();
    else window.setTimeout(finishOpening, 540);
  };

  root.classList.add('invitation-locked');
  welcome.showModal();
  openButton.addEventListener('click', () => openInvitation(true));
  welcome.addEventListener('cancel', (event) => {
    event.preventDefault();
    openInvitation(false);
  });
}

const countdown = document.querySelector<HTMLElement>('#cuenta-regresiva');
const countdownNumbers = countdown?.querySelector<HTMLElement>('.countdown-numbers');
const countdownFinished = countdown?.querySelector<HTMLElement>('.countdown-finished');

if (countdown && countdownNumbers && countdownFinished) {
  const target = Date.parse(countdown.dataset.date ?? '');
  if (Number.isFinite(target)) {
    const counters = [...countdown.querySelectorAll<HTMLElement>('[data-count]')];

    const updateCountdown = () => {
      const secondsLeft = Math.max(0, Math.ceil((target - Date.now()) / 1000));
      countdownNumbers.hidden = secondsLeft === 0;
      countdownFinished.hidden = secondsLeft > 0;
      if (secondsLeft === 0) return;

      const values = [
        Math.floor(secondsLeft / 86400),
        Math.floor((secondsLeft % 86400) / 3600),
        Math.floor((secondsLeft % 3600) / 60),
        secondsLeft % 60,
      ];
      counters.forEach((counter, index) => {
        const value = String(values[index]).padStart(2, '0');
        if (counter.textContent !== value) counter.textContent = value;
      });
      window.setTimeout(updateCountdown, 1000);
    };

    updateCountdown();
  }
}

const lightbox = document.querySelector<HTMLDialogElement>('#lightbox');
const galleryPhotos = [...document.querySelectorAll<HTMLAnchorElement>('[data-gallery-photo]')];

if (lightbox && galleryPhotos.length > 0) {
  const fullPhoto = lightbox.querySelector<HTMLImageElement>('.lightbox-photo');
  const caption = lightbox.querySelector('[data-gallery-caption]');
  const position = lightbox.querySelector('[data-gallery-index]');
  let current = 0;

  const showPhoto = (index: number) => {
    current = (index + galleryPhotos.length) % galleryPhotos.length;
    const photo = galleryPhotos[current];
    const description = photo.querySelector('img')?.alt ?? '';
    if (fullPhoto) {
      fullPhoto.src = photo.href;
      fullPhoto.alt = description;
      if (!reducedMotion.matches) {
        fullPhoto.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 240 });
      }
    }
    if (caption) caption.textContent = description;
    if (position) position.textContent = `${current + 1} / ${galleryPhotos.length}`;
  };

  galleryPhotos.forEach((photo, index) => {
    photo.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      lightbox.showModal();
    });
  });
  lightbox.querySelector('[data-gallery-close]')?.addEventListener('click', () => lightbox.close());
  lightbox.querySelector('[data-gallery-prev]')?.addEventListener('click', () => showPhoto(current - 1));
  lightbox.querySelector('[data-gallery-next]')?.addEventListener('click', () => showPhoto(current + 1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}

const gifts = document.querySelector<HTMLElement>('#regalos');
const giftStatus = gifts?.querySelector('[role="status"]');

if (gifts && giftStatus) {
  gifts.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy ?? '');
        giftStatus.textContent = gifts.dataset.copied ?? '';
      } catch {
        giftStatus.textContent = gifts.dataset.copyFailed ?? '';
      }
    });
  });
}

const rsvpForm = document.querySelector<HTMLFormElement>('#rsvp-form');
const rsvpFields = rsvpForm?.querySelector<HTMLFieldSetElement>('#rsvp-fields');
const guestCount = rsvpForm?.querySelector<HTMLOutputElement>('#guest-count');
const guestCountGroup = rsvpForm?.querySelector<HTMLElement>('#rsvp-guest-count');
const removeCompanion = guestCountGroup?.querySelector<HTMLButtonElement>('[data-remove-companion]');
const addCompanion = guestCountGroup?.querySelector<HTMLButtonElement>('[data-add-companion]');
const preview = document.querySelector<HTMLDialogElement>('#rsvp-preview');
const previewText = preview?.querySelector('#rsvp-preview-text');

if (rsvpForm?.dataset.messageLabels && rsvpFields && guestCount && guestCountGroup && removeCompanion && addCompanion) {
  const labels: typeof invitation.rsvp.message = JSON.parse(rsvpForm.dataset.messageLabels);
  const maxCompanions = Number(guestCountGroup.dataset.maxCompanions);
  const updateGuestCount = (count: number) => {
    const companions = Math.min(maxCompanions, Math.max(0, count));
    if (guestCount.value !== String(companions)) guestCount.value = String(companions);
    removeCompanion.disabled = companions === 0;
    addCompanion.disabled = companions === maxCompanions;
  };
  const updateAttendance = () => {
    const attends = new FormData(rsvpForm).get('attendance') === 'yes';
    guestCountGroup.hidden = !attends;
    updateGuestCount(Number(guestCount.value));
  };
  removeCompanion.addEventListener('click', () => updateGuestCount(Number(guestCount.value) - 1));
  addCompanion.addEventListener('click', () => updateGuestCount(Number(guestCount.value) + 1));
  rsvpFields.disabled = false;
  updateAttendance();
  rsvpForm.addEventListener('change', updateAttendance);
  rsvpForm.addEventListener('reset', () => window.requestAnimationFrame(updateAttendance));
  rsvpForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!rsvpForm.reportValidity()) return;

    const data = new FormData(rsvpForm);
    const name = String(data.get('guestName') ?? '').trim();
    const attends = data.get('attendance') === 'yes';
    const note = String(data.get('message') ?? '').trim();
    const message = [
      labels.greeting,
      `${labels.heading} · ${rsvpForm.dataset.weddingDate}`,
      '',
      `${labels.name}: ${name}`,
      `${labels.attendance}: ${attends ? labels.yes : labels.no}`,
      `${labels.total}: ${attends ? 1 + Number(guestCount.value) : 0}`,
      ...(note ? [`${labels.note}: ${note}`] : []),
    ].join('\n');

    if (rsvpForm.dataset.demo === 'true') {
      if (preview && previewText) {
        previewText.textContent = message;
        preview.showModal();
      }
      return;
    }

    const phone = rsvpForm.dataset.whatsapp ?? '';
    if (/^[1-9]\d{7,14}$/.test(phone)) {
      window.location.assign(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
    }
  });
}

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('is-revealed');
      reveal.unobserve(target);
    });
  }, { threshold: 0.13 });

  document.querySelectorAll('[data-reveal]').forEach((element) => reveal.observe(element));
}
