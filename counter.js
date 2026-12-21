const counter = document.querySelector('#counter');
const roles = [...counter.querySelectorAll('[data-role]')];
const panels = [...counter.querySelectorAll('form')];
const words = (english, hinglish, hindi) => ({en:english, hi:hinglish, 'hi-dev':hindi})[lang];

function showRole(role) {
  for (const button of roles) button.setAttribute('aria-pressed', String(button.dataset.role === role));
  for (const form of panels) form.hidden = form.id !== role;
  counter.querySelector('img').src = 'images/' + role + '.webp';
}
for (const button of roles) button.onclick = () => showRole(button.dataset.role);

function orderPreview(input) {
  const lines = input.trim().split(/[,\n]+/).filter(line => line.trim());
  if (!lines.length) return words('Add an item and quantity.', 'Item aur quantity likhein.', 'सामान और मात्रा लिखें।');
  return lines.map(line => {
    const match = line.trim().match(/^(.+?)\s+([1-9]\d{0,4})\s+(packs?|boxes|box|pcs|strips?|rolls?)$/i);
    return match ? match[1] + '  ×  ' + match[2] + ' ' + match[3] :
      words('Check quantity and unit', 'Quantity aur unit check karein', 'मात्रा और यूनिट जाँचें') + ' — ' + line.trim();
  }).join('\n');
}

const invoices = {
  '1248':'12 Dec · Cotton rolls × 10 · ₹450',
  '1251':'14 Dec · Bandages × 6 · ₹180'
};
const stock = {
  cotton: [['C12', 12], ['C18', 8]],
  bandage: [['B07', 4]]
};
function preview(form) {
  const data = new FormData(form);
  if (form.id === 'stockist') return orderPreview(data.get('message'));
  if (form.id === 'chemist') {
    const number = data.get('bill').trim();
    return Object.hasOwn(invoices, number) ? '#' + number + ' · City Medical\n' + invoices[number] :
      words('Try 1248 or 1251.', '1248 ya 1251 try karein.', '1248 या 1251 डालें।');
  }
  const lots = stock[data.get('item')];
  const available = lots.reduce((total, row) => total + row[1], 0);
  const short = Number(data.get('qty')) - available;
  return lots.map(([batch, count]) => batch + ' × ' + count).join('  +  ') + '\n' +
    (short > 0 ? words('Short by ', 'Kami ', 'कमी ') + short : words('In stock', 'Stock mein hai', 'स्टॉक में है'));
}
for (const form of panels) {
  const result = form.querySelector('output');
  form.oninput = () => result.textContent = '';
  form.onsubmit = event => {
    event.preventDefault();
    result.textContent = preview(form);
  };
}
document.querySelector('#lang-select').addEventListener('change', () => {
  for (const form of panels) form.querySelector('output').textContent = '';
});
