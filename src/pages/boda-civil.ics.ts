import type { APIRoute } from 'astro';
import { invitation } from '../config/invitation';

const encoder = new TextEncoder();

function foldCalendarLine(line: string) {
  let output = '';
  let bytes = 0;
  for (const character of line) {
    const size = encoder.encode(character).length;
    if (bytes + size > 75) {
      output += '\r\n ';
      bytes = 1;
    }
    output += character;
    bytes += size;
  }
  return output;
}

function calendarText(text: string) {
  return text
    .replaceAll('\\', '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replaceAll(',', '\\,')
    .replaceAll(';', '\\;');
}

function utcStamp(date: Date) {
  return date.toISOString().replace(/[-:]|\.\d{3}/g, '');
}

export const GET: APIRoute = ({ site }) => {
  const { event, ceremony, countdown, sharing } = invitation;
  const start = new Date(event.date);
  const end = new Date(start.getTime() + countdown.calendar.durationMinutes * 60_000);
  const location = [ceremony.venue, ceremony.detail, ceremony.address, ceremony.district].filter(Boolean).join(', ');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Invitaciones digitales//Boda civil//ES',
    'BEGIN:VEVENT',
    `UID:boda-civil-${utcStamp(start)}@${site?.hostname ?? 'invitaciones.local'}`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART:${utcStamp(start)}`,
    `DTEND:${utcStamp(end)}`,
    `SUMMARY:${calendarText(countdown.calendar.title)}`,
    `DESCRIPTION:${calendarText(sharing.description)}`,
    `LOCATION:${calendarText(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ];
  return new Response(lines.map(foldCalendarLine).join('\r\n'), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
