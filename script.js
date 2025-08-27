// === MENU BURGER TOGGLE ===
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('nav-active');
  // Optionnel : bloquer le scroll du body quand le menu est ouvert sur mobile
  document.body.classList.toggle('no-scroll');
});

// === TABS SECTION ABOUT ME ===
function openTab(evt, tabName) {
  // Masquer tout le contenu des onglets
  const tabContents = document.querySelectorAll(".tab-content");
  tabContents.forEach(content => content.classList.remove("active-tab"));

  // Supprimer la classe "active" de tous les onglets
  const tabLinks = document.querySelectorAll(".tab-link");
  tabLinks.forEach(link => link.classList.remove("active"));

  // Afficher l'onglet sélectionné
  const currentTab = document.getElementById(tabName);
  if (currentTab) currentTab.classList.add("active-tab");
  evt.currentTarget.classList.add("active");
}

// === CARDS INTERACTIVE (OPTIONNEL) ===
function activateCard(card) {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(c => c.classList.remove('active'));
  card.classList.add('active');
}

// === ANIMATION DE TEXTE ===
if (typeof Typed !== 'undefined') {
  var typed = new Typed(".text", {
    strings: [
      "Analyste de données",
      "Administratrice réseaux junior",
      "Administratrice de base de données",
      "Analyste en cybersécurité junior"
    ],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
  });
}

// === FERMER LE MENU SUR CLIQUE D’UN LIEN (PRATIQUE SUR MOBILE) ===
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('nav-active')) {
      navLinks.classList.remove('nav-active');
      document.body.classList.remove('no-scroll');
    }
  });
});
