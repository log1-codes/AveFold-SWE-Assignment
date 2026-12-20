function escapeValue(value = '') {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildVCard(profile) {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeValue(profile.name)}`,
    `TITLE:${escapeValue(profile.role)}`,
    `EMAIL;TYPE=INTERNET:${escapeValue(profile.email)}`,
    `NOTE:${escapeValue(profile.bio)}`,
    'END:VCARD',
  ].join('\r\n');
}

/** Generates and downloads a .vcf contact file — no server needed. */
export function downloadVCard(profile) {
  const blob = new Blob([buildVCard(profile)], {
    type: 'text/vcard;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${profile.name.toLowerCase().replace(/\s+/g, '-')}.vcf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
