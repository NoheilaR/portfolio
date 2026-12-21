// === Projets ===
const projects = [
  {
    id: 35,
    title: { fr: "Du tableau Excel à l’appli", en: "From spreadsheet to app" },
    type: "personnel",
    description: { fr: "Un outil sur mesure qui remplace un tableau Excel : saisie sur téléphone, doublons détectés, suivi de facturation. À essayer en ligne.", en: "Full demo of a custom tool replacing a spreadsheet: mobile job sheets, duplicate checks, Excel import, invoicing follow-up, Excel and PDF export." },
    tech: [
      { name: "Vue.js", icon: "fab fa-vuejs" },
      { name: "TypeScript", icon: "fas fa-code" },
      { name: "IndexedDB", icon: "fas fa-database" }
    ],
    img: "assets/img/demo-excel-outil.jpg",
    link: "https://demo.noheila-dev.fr/",
    featured: true,
    badge: "Démo à essayer"
  },
  {
    id: 33,
    title: { fr: "Stampik", en: "Stampik" },
    type: "client",
    description: { fr: "Cartes de fidélité digitales pour commerçants : à points ou à visites, ajoutées à Apple Wallet ou Google Wallet en un scan, sans application à installer.", en: "Digital loyalty cards for shops, added to Apple Wallet or Google Wallet with one scan, no app required." },
    tech: [
      { name: "Vue.js", icon: "fab fa-vuejs" },
      { name: "Nuxt", icon: "fas fa-layer-group" },
      { name: "JavaScript", icon: "fab fa-js-square" }
    ],
    img: "assets/img/stampik.jpg",
    link: "https://stampik.fr/",
    demoVideo: "assets/video/stampik-demo.mp4",
    demoCredit: "Vidéo de démo : motion design réalisé par mes soins.",
    featured: true
  },
  {
    id: 27,
    title: { fr: "Configurateur de devis Villemin", en: "Villemin Quote Configurator" },
    type: "client",
    description: { fr: "Développement d’un configurateur de devis en 8 étapes pour Villemin (menuisier). Qualification des demandes, suivi via Google Tag Manager et gestion de l’hébergement." },
    tech: [
      { name: "WordPress", icon: "fab fa-wordpress" },
      { name: "JavaScript", icon: "fab fa-js-square" },
      { name: "Google Tag Manager", icon: "fas fa-tags" }
    ],
    img: "assets/img/villemin.png",
    link: "https://www.villemin.fr/configurateur-de-devis/",
    featured: true
  },
  {
    id: 28,
    title: { fr: "Marchal Électricité", en: "Marchal Électricité" },
    type: "client",
    description: { fr: "Site vitrine pour un électricien à Tours : présentation des prestations, galerie de chantiers et formulaire de demande de devis.", en: "Showcase site for an electrician in Tours: services, project gallery and quote request form." },
    tech: [
      { name: "HTML", icon: "fab fa-html5" },
      { name: "CSS", icon: "fab fa-css3-alt" },
      { name: "JavaScript", icon: "fab fa-js-square" }
    ],
    img: "assets/img/marchal.jpg",
    link: "https://ramwebb.github.io/marchal/",
    featured: false
  },
  {
    id: 29,
    title: { fr: "Plâtrerie Delmas", en: "Plâtrerie Delmas" },
    type: "client",
    description: { fr: "Site vitrine pour un plaquiste à Mâcon : cloisons, doublages, plafonds, bandes et enduits. Mise en avant des réalisations et devis gratuit.", en: "Showcase site for a drywall contractor in Mâcon, with portfolio and free quote." },
    tech: [
      { name: "HTML", icon: "fab fa-html5" },
      { name: "CSS", icon: "fab fa-css3-alt" },
      { name: "JavaScript", icon: "fab fa-js-square" }
    ],
    img: "assets/img/platrerie.jpg",
    link: "https://ramwebb.github.io/Platrerie-Delmas/",
    featured: false
  },
  {
    id: 34,
    title: { fr: "Mot pour Mot", en: "Mot pour Mot" },
    type: "personnel",
    description: { fr: "Party game de mots en 2v2 et en temps réel : chaque équipe fait deviner des mots sans prononcer les mots interdits, avec des parties synchronisées par WebSocket.", en: "Real-time 2v2 word party game: teams get each other to guess words while avoiding forbidden ones, with games synced over WebSocket." },
    tech: [
      { name: "React.js", icon: "fab fa-react" },
      { name: "WebSocket", icon: "fas fa-plug" },
      { name: "Socket.IO", icon: "fas fa-bolt" }
    ],
    img: "assets/img/motpourmot.jpg",
    link: "https://jeu-des-mots.noheila-dev.fr/",
    featured: false
  },
  {
    id: 30,
    title: { fr: "Bréval Chauffage", en: "Bréval Chauffage" },
    type: "client",
    description: { fr: "Site vitrine pour un chauffagiste RGE à Lyon : installation, entretien et dépannage de chaudières, pompes à chaleur et planchers chauffants.", en: "Showcase site for a certified heating engineer in Lyon." },
    tech: [
      { name: "HTML", icon: "fab fa-html5" },
      { name: "CSS", icon: "fab fa-css3-alt" },
      { name: "JavaScript", icon: "fab fa-js-square" }
    ],
    img: "assets/img/breval.jpg",
    link: "https://ramwebb.github.io/Breval-Chauffage/",
    featured: false
  },
  {
    id: 31,
    title: { fr: "Ferrand Maçonnerie", en: "Ferrand Maçonnerie" },
    type: "client",
    description: { fr: "Site vitrine pour une entreprise familiale de maçonnerie près de Mâcon : rénovation de pierre, dalles, enduits et murs de clôture.", en: "Showcase site for a family masonry business near Mâcon." },
    tech: [
      { name: "HTML", icon: "fab fa-html5" },
      { name: "CSS", icon: "fab fa-css3-alt" }
    ],
    img: "assets/img/ferrand.jpg",
    link: "https://ramwebb.github.io/Ferrand-Maconnerie/",
    featured: false
  },
  {
    id: 32,
    title: { fr: "Berthier Couverture", en: "Berthier Couverture" },
    type: "client",
    description: { fr: "Site vitrine pour un couvreur-zingueur à Cholet : rénovation de toiture, réparation de fuites, zinguerie, charpente et démoussage.", en: "Showcase site for a roofer in Cholet." },
    tech: [
      { name: "HTML", icon: "fab fa-html5" },
      { name: "CSS", icon: "fab fa-css3-alt" }
    ],
    img: "assets/img/berthier.jpg",
    link: "https://ramwebb.github.io/Berthier-Couverture/",
    featured: false
  },
  {
    id: 18,
    title: { fr: "Chiffrio", en: "Chiffrio" },
    type: "personnel",
    description: { fr: "Application web de chiffrement/déchiffrement (César, Vigenère, RSA). Interface moderne en React, animations fluides, responsive.", en: "Text encryption/decryption app. Modern React UI, smooth animations." },
    tech: [
      { name: "React.js", icon: "fab fa-react" },
      { name: "JavaScript", icon: "fab fa-js-square" },
      { name: "CSS", icon: "fab fa-css3-alt" }
    ],
    img: "assets/img/chiffrio.png",
    link: "https://chiffrio-frontend.onrender.com/",
    featured: false
  },
  {
    id: 25,
    title: { fr: "Write Your Path", en: "Write Your Path" },
    type: "personnel",
    description: { fr: "Accompagnement des transitions internationales : ancrage, organisation et épanouissement pour expatriés et nomades.", en: "Support for international transitions: anchoring, organization, and fulfillment." },
    tech: [
      { name: "WordPress", icon: "fab fa-wordpress" },
      { name: "Elementor", icon: "fa-brands fa-elementor" }
    ],
    img: "assets/img/wyp.png",
    link: "https://wordpress-eil0gcdwn0dgwsb1ynxdlt7c.57.131.147.51.sslip.io/",
    featured: false
  },
  {
    id: 19,
    title: { fr: "BedCleaner Site", en: "BedCleaner Site" },
    type: "personnel",
    description: { fr: "Création d'un site sous WordPress avec Elementor, en assurant la conception, l'hébergement et la sécurité.", en: "WordPress site with Elementor, hosting, and security." },
    tech: [
      { name: "WordPress", icon: "fab fa-wordpress" },
      { name: "Elementor", icon: "fa-brands fa-elementor" }
    ],
    img: "assets/img/bedcleaner.png",
    link: "https://www.bedcleaner.fr/",
    featured: false
  },
  {
    id: 20,
    title: { fr: "Made In Pizza", en: "Made In Pizza" },
    type: "personnel",
    description: { fr: "Site pour une pizzeria avec système de commande en ligne.", en: "Pizzeria site with online ordering." },
    tech: [
      { name: "WordPress", icon: "fab fa-wordpress" },
      { name: "CSS", icon: "fab fa-css3-alt" }
    ],
    img: "assets/img/pizza.png",
    link: "assets/video/defilement_3-madeinpizza.mp4",
    featured: false
  },
  {
    id: 21,
    title: { fr: "Agence Digitale", en: "Agence Digitale" },
    type: "personnel",
    description: { fr: "Refonte du site d'une agence digitale avec WordPress.", en: "Digital agency site redesign." },
    tech: [
      { name: "WordPress", icon: "fab fa-wordpress" },
      { name: "CSS", icon: "fab fa-css3-alt" }
    ],
    img: "assets/img/site_1_mac.png",
    link: "assets/video/defilement_site1.mp4",
    featured: false
  },
  {
    id: 23,
    title: { fr: "Association Al Jisr", en: "Association Al Jisr" },
    type: "personnel",
    description: { fr: "Site web pour valoriser les missions d'une association dynamique.", en: "Association showcase site." },
    tech: [
      { name: "WordPress", icon: "fab fa-wordpress" },
      { name: "Elementor", icon: "fa-brands fa-elementor" }
    ],
    img: "assets/img/aljisr.png",
    link: "assets/video/aljisr.mp4",
    featured: false
  },
  {
    id: 24,
    title: { fr: "Myam Boulange", en: "Myam Boulange" },
    type: "personnel",
    description: { fr: "Site vitrine pour une pâtisserie artisanale.", en: "Artisanal bakery showcase." },
    tech: [
      { name: "WordPress", icon: "fab fa-wordpress" },
      { name: "Elementor", icon: "fa-brands fa-elementor" }
    ],
    img: "assets/img/maymay.png",
    link: "assets/video/maymay-boulange.mp4",
    featured: false
  },
  {
    id: 26,
    title: { fr: "Système de Ticketing", en: "Ticketing System" },
    type: "personnel",
    description: { fr: "Plateforme de gestion de tickets et support client avec interface intuitive.", en: "Ticket and customer support management platform." },
    tech: [
      { name: "PHP", icon: "fab fa-php" },
      { name: "JavaScript", icon: "fab fa-js-square" },
      { name: "MySQL", icon: "fas fa-database" }
    ],
    img: "assets/img/ticketing-site.png",
    link: "",
    featured: false
  }
];

// === Travaux de design graphique ===
const designWorks = [
  {
    id: 1,
    title: { fr: "Identité visuelle Club Devers", en: "Club Devers Visual Identity" },
    type: "design",
    description: { fr: "Création complète d'identité visuelle incluant logo, charte graphique et supports de communication.", en: "Complete visual identity creation." },
    images: [
      "assets/img/id_devers.jpg",
      "assets/img/logo_devers.jpg",
      "assets/img/planche1.png",
      "assets/img/mockup_devers.jpg",
      "assets/img/fin_devers.jpg"
    ],
    category: "Identité visuelle"
  },
  {
    id: 2,
    title: { fr: "Supports Print BedCleaner", en: "BedCleaner Print Materials" },
    type: "design",
    description: { fr: "Conception de supports de communication print : cartes de visite, flyers, affiches.", en: "Print communication materials design." },
    images: [
      "assets/img/bedcleaner_recto.jpg",
      "assets/img/bedcleaner_verso.jpg"
    ],
    category: "Print"
  },
  {
    id: 3,
    title: { fr: "Identité visuelle Sara Greenway", en: "Sara Greenway Visual Identity" },
    type: "design",
    description: { fr: "Identité visuelle et papeterie pour une entreprise de transport et logistique : logo, cartes de visite et papier en-tête.", en: "Visual identity and stationery for a transport and logistics company." },
    images: [
      "assets/img/papier.png",
      "assets/img/carte.png",
      "assets/img/recto.png",
      "assets/img/verso.png"
    ],
    category: "Identité visuelle"
  }
];

// === Rendu des projets dans le Bento Grid ===
const portfolioGrid = document.getElementById('portfolioGrid');
const designGrid = document.getElementById('designGrid');
const modalsContainer = document.getElementById('modalsContainer');

// === Double Swiper des projets ===
// PC : 2 rangées, l'une défile vers la gauche, l'autre vers la droite.
// Mobile : 1 seule rangée avec tous les projets.
let portfolioSwipers = [];

function initPortfolioSwiper() {
  const rowA = document.getElementById('portfolioRowA');
  const rowB = document.getElementById('portfolioRowB');
  const wrapperB = document.getElementById('portfolioGridB');
  if (!rowA || !rowB || !wrapperB || !portfolioGrid || typeof Swiper === 'undefined') return;

  const cards = Array.from(portfolioGrid.querySelectorAll('.project-card'));
  const mq = window.matchMedia('(max-width: 768px)');

  const baseOptions = (row) => ({
    spaceBetween: 20,
    grabCursor: true,
    watchOverflow: true,
    scrollbar: {
      el: row.querySelector('.portfolio-scrollbar'),
      draggable: true,
      dragSize: 'auto'
    }
  });

  const update = () => {
    portfolioSwipers.forEach(sw => sw.destroy(true, true));
    portfolioSwipers = [];

    if (mq.matches) {
      cards.forEach(card => portfolioGrid.appendChild(card));
      rowB.hidden = true;
      portfolioSwipers.push(new Swiper(rowA, {
        ...baseOptions(rowA),
        slidesPerView: 1.1,
        spaceBetween: 15,
        navigation: {
          prevEl: rowA.querySelector('.portfolio-prev'),
          nextEl: rowA.querySelector('.portfolio-next')
        },
        breakpoints: { 560: { slidesPerView: 1.6 } }
      }));
      return;
    }

    const half = Math.ceil(cards.length / 2);
    cards.slice(0, half).forEach(card => portfolioGrid.appendChild(card));
    cards.slice(half).forEach(card => wrapperB.appendChild(card));
    rowB.hidden = false;

    const desktopOptions = (row, reverse) => ({
      ...baseOptions(row),
      slidesPerView: 2,
      breakpoints: { 1200: { slidesPerView: 3 } },
      rewind: true,
      speed: 800,
      initialSlide: reverse ? cards.length : 0,
      autoplay: {
        delay: 3500,
        reverseDirection: reverse,
        pauseOnMouseEnter: true,
        disableOnInteraction: false
      }
    });

    portfolioSwipers.push(new Swiper(rowA, desktopOptions(rowA, false)));
    portfolioSwipers.push(new Swiper(rowB, desktopOptions(rowB, true)));
  };

  update();
  mq.addEventListener('change', update);
}

function renderProjects() {
  if (!portfolioGrid || !modalsContainer) return;

  portfolioGrid.innerHTML = '';
  modalsContainer.innerHTML = '';

  projects.forEach((project, index) => {
    const isVideo = project.link && project.link.includes('.mp4');
    const linkIcon = isVideo ? 'fas fa-play-circle' : 'fas fa-external-link-alt';

    // Création de la carte projet
    const card = document.createElement('div');
    card.className = 'bento-card project-card swiper-slide' + (project.featured ? ' featured' : '');
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (index * 100));

    card.innerHTML = `
      <div class="project-image">
        ${isVideo
          ? `<video muted loop playsinline><source src="${project.link}" type="video/mp4"></video>`
          : `<img src="${project.img}" alt="${project.title.fr}" loading="lazy">`
        }
        ${project.badge ? `<span class="project-badge">${project.badge}</span>` : ''}
        <div class="project-overlay">
          ${project.link ? `<a href="${project.link}" target="_blank" rel="noopener" class="project-link" aria-label="Visiter le site"><i class="${linkIcon}"></i></a>` : ''}
          <button class="project-link modal-trigger" data-id="${project.id}" aria-label="Voir les détails"><i class="fas fa-info-circle"></i></button>
        </div>
      </div>
      <div class="project-content">
        <div class="project-tech">
          ${project.tech.map(t => `<span class="tech-tag"><i class="${t.icon}"></i> ${t.name}</span>`).join('')}
        </div>
        <h3>${project.title.fr}</h3>
        <p>${project.description.fr}</p>
      </div>
    `;

    // Hover sur vidéo pour la lire
    if (isVideo) {
      const video = card.querySelector('video');
      if (video) {
        card.addEventListener('mouseenter', () => video.play());
        card.addEventListener('mouseleave', () => {
          video.pause();
          video.currentTime = 0;
        });
      }
    }

    portfolioGrid.appendChild(card);

    // Création du modal
    const modal = document.createElement('div');
    modal.id = `modal-${project.id}`;
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <span class="close-modal" aria-label="Fermer">&times;</span>
        <h2>${project.title.fr}</h2>
        ${project.demoVideo
          ? `<video class="modal-video-vertical" controls playsinline preload="metadata"><source src="${project.demoVideo}" type="video/mp4"></video>
             <p class="modal-video-credit">${project.demoCredit}</p>`
          : isVideo
            ? `<video controls style="width:100%; max-height:400px; border-radius:20px; margin:20px 0;"><source src="${project.link}" type="video/mp4"></video>`
            : `<img src="${project.img}" alt="${project.title.fr}">`
        }
        <p>${project.description.fr}</p>
        <div class="modal-tech">
          ${project.tech.map(t => `<span class="tech-tag"><i class="${t.icon}"></i> ${t.name}</span>`).join('')}
        </div>
        ${project.link && !isVideo ? `
          <p style="margin-top:25px;">
            <a href="${project.link}" target="_blank" rel="noopener" class="cta-primary">
              <i class="fas fa-external-link-alt"></i> Visiter le site
            </a>
          </p>` : ''
        }
        ${isVideo ? `
          <p style="margin-top:25px;">
            <a href="${project.link}" target="_blank" rel="noopener" class="cta-primary">
              <i class="fas fa-play-circle"></i> Voir la démo complète
            </a>
          </p>` : ''
        }
      </div>
    `;
    modalsContainer.appendChild(modal);
  });
}

// === Rendu des travaux de design ===
function renderDesignWorks() {
  if (!designGrid || !modalsContainer) return;

  designGrid.innerHTML = '';

  designWorks.forEach((work, index) => {
    // Création de la carte design
    const card = document.createElement('div');
    card.className = 'bento-card design-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (index * 100));

    // Utiliser la première image comme aperçu
    const previewImage = work.images[0];

    card.innerHTML = `
      <div class="design-image-container">
        <img src="${previewImage}" alt="${work.title.fr}" loading="lazy">
        <div class="design-overlay">
          <button class="design-btn modal-trigger" data-id="design-${work.id}" aria-label="Voir la galerie">
            <i class="fas fa-images"></i>
          </button>
        </div>
      </div>
      <div class="design-content">
        <span class="design-category">${work.category}</span>
        <h3>${work.title.fr}</h3>
        <p>${work.description.fr}</p>
      </div>
    `;

    designGrid.appendChild(card);

    // Création du modal avec galerie
    const modal = document.createElement('div');
    modal.id = `modal-design-${work.id}`;
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <span class="close-modal" aria-label="Fermer">&times;</span>
        <h2>${work.title.fr}</h2>
        <span class="design-category">${work.category}</span>
        <p style="margin: 20px 0;">${work.description.fr}</p>
        <div class="design-modal-gallery">
          ${work.images.map(img => `<img src="${img}" alt="${work.title.fr}" loading="lazy" onclick="window.open('${img}', '_blank')">`).join('')}
        </div>
      </div>
    `;
    modalsContainer.appendChild(modal);
  });
}

// === Initialisation ===
document.addEventListener('DOMContentLoaded', () => {
  // Rendu des projets
  renderProjects();
  initPortfolioSwiper();

  // Rendu des travaux de design
  renderDesignWorks();

  // Initialisation AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-out-cubic'
    });
  }

  // Gestion des modals
  const closeModals = () => {
    document.querySelectorAll('.modal').forEach(m => {
      m.style.display = 'none';
      m.querySelectorAll('video').forEach(v => v.pause());
    });
    document.body.style.overflow = 'auto';
  };

  document.addEventListener('click', e => {
    // Ouvrir modal
    if (e.target.closest('.modal-trigger')) {
      const id = e.target.closest('.modal-trigger').dataset.id;
      const modal = document.getElementById(`modal-${id}`);
      if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
    }

    // Fermer modal
    if (e.target.classList.contains('close-modal') || e.target.classList.contains('modal')) {
      closeModals();
    }
  });

  // Fermer modal avec ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModals();
    }
  });

  // Smooth scroll pour la navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Retour en haut au clic sur le logo
  const logoContainer = document.querySelector('.logo-container');
  if (logoContainer) {
    logoContainer.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
