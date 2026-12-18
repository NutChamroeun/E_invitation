function toUtcCalendarStamp(isoString) {
  const d = new Date(isoString);
  return d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

export function buildGoogleCalendarUrl(config) {
  const title = `សិរីមង្គលអាពាហ៍ពិពាហ៍ ${config.groom.khmerName} & ${config.bride.khmerName} (${config.groom.shortEnglishName} & ${config.bride.shortEnglishName})`;
  const start = toUtcCalendarStamp(config.wedding.receptionIsoDate || config.wedding.isoDate);
  const end = toUtcCalendarStamp(config.wedding.endIsoDate || '2027-02-20T21:30:00+07:00');
  const details = [
    `ពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍ ${config.groom.khmerName} និង ${config.bride.khmerName}`,
    `${config.wedding.dateKh} (${config.wedding.lunarDateKh})`,
    `ទីតាំង៖ ${config.venue.nameKh}`,
    `ផែនទី៖ ${config.venue.googleMapsUrl}`,
  ].join('\n');
  const location = `${config.venue.nameKh} (${config.venue.nameEn})`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
    ctz: 'Asia/Phnom_Penh',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadWeddingIcs(config) {
  const start = toUtcCalendarStamp(config.wedding.receptionIsoDate || config.wedding.isoDate);
  const end = toUtcCalendarStamp(config.wedding.endIsoDate || '2027-02-20T21:30:00+07:00');
  const nowStamp = toUtcCalendarStamp(new Date().toISOString());
  const summary = `សិរីមង្គលអាពាហ៍ពិពាហ៍ ${config.groom.khmerName} & ${config.bride.khmerName}`;
  const description = `សូមគោរពអញ្ជើញចូលរួមពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍ ${config.groom.khmerName} និង ${config.bride.khmerName}\\nផែនទី៖ ${config.venue.googleMapsUrl}`;
  const location = `${config.venue.nameKh} - ${config.venue.nameEn}`;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LurnLurn Cambodia//Khmer Wedding E-Invitation//KM',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:wedding-${config.edition.toLowerCase()}-2027@lurnlurn.com`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    `URL:${config.venue.googleMapsUrl}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:ថ្ងៃស្អែក ពិធីមង្គលការ សុខ វិសាល & ចាន់ សុភា',
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    'DESCRIPTION:ពិធីមង្គលការ សុខ វិសាល & ចាន់ សុភា នឹងចាប់ផ្តើមក្នុងរយៈពេល ២ ម៉ោងទៀត',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${config.groom.shortEnglishName.toLowerCase()}-${config.bride.shortEnglishName.toLowerCase()}-wedding.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}