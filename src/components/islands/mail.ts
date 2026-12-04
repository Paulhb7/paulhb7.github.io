// Decoded at click time so the address appears neither in the HTML nor as a literal in the bundle.
const address = () => 'moc.liamg@etsabrabluap'.split('').reverse().join('');

const TOAST_ID = 'mail-toast';

// mailto: does nothing when no mail app is set up, so also copy the address and show it with a webmail link.
function showToast(email: string, copied: boolean) {
  document.getElementById(TOAST_ID)?.remove();
  const fr = document.documentElement.lang.startsWith('fr');
  const box = document.createElement('div');
  box.id = TOAST_ID;
  box.setAttribute('role', 'status');
  box.className =
    'fixed bottom-6 left-1/2 z-[100] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-white/15 bg-[#0b0b14]/95 px-5 py-3 text-sm text-white shadow-2xl backdrop-blur';

  const label = document.createElement('span');
  label.textContent = copied ? (fr ? 'Adresse copiée :' : 'Address copied:') : fr ? 'Mon adresse :' : 'My address:';
  label.className = 'text-white/60';

  const mail = document.createElement('a');
  mail.href = `mailto:${email}`;
  mail.textContent = email;
  mail.className = 'font-medium underline decoration-white/30 underline-offset-4 hover:decoration-white';

  const gmail = document.createElement('a');
  gmail.href = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(email)}`;
  gmail.target = '_blank';
  gmail.rel = 'noopener';
  gmail.textContent = fr ? 'Ouvrir dans Gmail ↗' : 'Open in Gmail ↗';
  gmail.className = 'text-white/60 hover:text-white';

  const close = document.createElement('button');
  close.type = 'button';
  close.setAttribute('aria-label', fr ? 'Fermer' : 'Close');
  close.textContent = '×';
  close.className = 'text-lg leading-none text-white/50 hover:text-white';
  close.onclick = () => box.remove();

  box.append(label, mail, gmail, close);
  document.body.append(box);
  setTimeout(() => box.remove(), 12000);
}

export const mailto = () => {
  const email = address();
  const show = (copied: boolean) => showToast(email, copied);
  navigator.clipboard?.writeText(email).then(() => show(true), () => show(false)) ?? show(false);
  window.location.href = `mailto:${email}`;
};
