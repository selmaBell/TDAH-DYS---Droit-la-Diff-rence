// Interactions simples du prototype « Droit à la Différence ».
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.setAttribute('aria-label', opened ? 'Fermer le menu' : 'Ouvrir le menu');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Ouvrir le menu');
}));

const accessButton = document.querySelector('.access-btn');
const accessPanel = document.querySelector('#access-panel');
accessButton.addEventListener('click', () => {
  accessPanel.hidden = !accessPanel.hidden;
  accessButton.setAttribute('aria-expanded', String(!accessPanel.hidden));
});
document.querySelector('#font-toggle').addEventListener('click', () => {
  const enabled = document.documentElement.classList.toggle('large-text');
  document.querySelector('#font-toggle').textContent = enabled ? 'Taille normale' : 'Agrandir les textes';
});
document.querySelector('#contrast-toggle').addEventListener('click', () => {
  const enabled = document.body.classList.toggle('high-contrast');
  document.querySelector('#contrast-toggle').textContent = enabled ? 'Contraste normal' : 'Contraste renforcé';
});
document.querySelector('#reset-access').addEventListener('click', () => {
  document.documentElement.classList.remove('large-text');
  document.body.classList.remove('high-contrast');
  document.querySelector('#font-toggle').textContent = 'Agrandir les textes';
  document.querySelector('#contrast-toggle').textContent = 'Contraste renforcé';
});
document.querySelector('#year').textContent = new Date().getFullYear();

// Préparer un e-mail sans transmettre les données à un service externe.
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = data.get('objet');
    const body = `Nom : ${data.get('nom')}\nE-mail : ${data.get('email')}\n\n${data.get('message')}`;
    window.location.href = 'mailto:dysdroitaladifference@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    document.querySelector('#contact-status').textContent = 'Si votre messagerie ne s’ouvre pas, vous pouvez nous écrire directement à l’adresse indiquée.';
  });
}
