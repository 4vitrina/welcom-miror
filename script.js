/* VITRINA | Interactions */
"use strict";

/*
  CONFIGURATION
  Remplacez ces valeurs par les coordonnées officielles avant publication.
  WhatsApp : numéro international sans +, espaces ni tirets.
  Facebook : URL complète de la page officielle.
*/
const VITRINA_CONFIG = {
  whatsappNumber: "22781265075",
  facebookUrl: "https://www.facebook.com/",
  whatsappMessage: "Bonjour VITRINA, je souhaite discuter d'un projet digital."
};

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const backToTop = document.querySelector(".back-to-top");
  const year = document.querySelector("#current-year");

  if (year) year.textContent = new Date().getFullYear();

  // Icônes Lucide
  const renderIcons = () => {
    if (window.lucide) window.lucide.createIcons();
  };
  renderIcons();

  // Liens WhatsApp et Facebook
  const whatsappUrl = `https://wa.me/${VITRINA_CONFIG.whatsappNumber}?text=${encodeURIComponent(VITRINA_CONFIG.whatsappMessage)}`;
  document.querySelectorAll("[data-whatsapp-link]").forEach(link => {
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
  document.querySelectorAll("[data-facebook-link]").forEach(link => {
    link.href = VITRINA_CONFIG.facebookUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  // Navigation mobile
  const closeMenu = () => {
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Ouvrir le menu");
    document.body.classList.remove("menu-open");
    if (menuToggle) menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    renderIcons();
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    renderIcons();
  });

  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // État du header et bouton retour en haut
  const updateScrollUI = () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 12);
    backToTop?.classList.toggle("visible", y > 550);
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Apparition progressive des blocs
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Filtres du portfolio
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        item.classList.toggle("active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });
      projectCards.forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  });

  // Détails des cinq pôles de services
  const serviceDetails = {
    web: {
      kicker: "VITRINA WEB",
      title: "Votre activité mérite son propre espace.",
      description: "Nous concevons des sites web professionnels, responsives et faciles à parcourir pour présenter votre activité, vos services et vos informations essentielles.",
      items: ["Sites vitrines et pages de présentation", "Mini-sites et landing pages commerciales", "Sites institutionnels et événementiels", "Expérience adaptée aux smartphones"]
    },
    catalog: {
      kicker: "VITRINA CATALOG",
      title: "Vos produits, clairement présentés.",
      description: "Nous organisons vos produits dans des supports numériques élégants, simples à consulter et faciles à partager avec vos clients.",
      items: ["Catalogues interactifs et PDF", "Catalogues de collections et de vente en gros", "Menus et présentations de produits", "Liens de contact et de commande selon le besoin"]
    },
    qr: {
      kicker: "VITRINA QR",
      title: "Un scan pour ouvrir de nouvelles possibilités.",
      description: "Nous associons un QR code à une page utile : catalogue, vitrine, fiche produit, menu ou informations de contact.",
      items: ["QR code vers une vitrine ou un catalogue", "QR code produit et support imprimé", "Pages de contact et de promotion", "Solutions dynamiques selon le projet"]
    },
    studio: {
      kicker: "VITRINA STUDIO",
      title: "Une identité qui vous ressemble.",
      description: "Nous créons des univers visuels cohérents et des supports de communication adaptés à votre marque et à vos publics.",
      items: ["Logo et identité visuelle", "Flyers, affiches et visuels sociaux", "Cartes de visite et brochures", "Supports graphiques commerciaux"]
    },
    solutions: {
      kicker: "VITRINA SOLUTIONS",
      title: "Des outils construits autour de votre activité.",
      description: "Lorsque les solutions standard ne suffisent pas, nous étudions et développons des outils web adaptés à vos processus.",
      items: ["Formulaires et demandes de devis", "Réservation et suivi de commandes", "Tableaux de bord et interfaces d'administration", "Applications web personnalisées"]
    }
  };

  const dialog = document.querySelector("#service-dialog");
  const dialogTitle = document.querySelector("#dialog-title");
  const dialogKicker = document.querySelector("#dialog-kicker");
  const dialogDescription = document.querySelector("#dialog-description");
  const dialogList = document.querySelector("#dialog-list");

  document.querySelectorAll("[data-service]").forEach(button => {
    button.addEventListener("click", () => {
      const details = serviceDetails[button.dataset.service];
      if (!details || !dialog) return;
      dialogKicker.textContent = details.kicker;
      dialogTitle.textContent = details.title;
      dialogDescription.textContent = details.description;
      dialogList.replaceChildren(...details.items.map(item => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      }));
      if (typeof dialog.showModal === "function") dialog.showModal();
      else window.location.hash = "#contact";
    });
  });

  dialog?.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.querySelector("#dialog-cta")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  // Formulaire : validation native, l'envoi est pris en charge par Netlify Forms
  const form = document.querySelector(".contact-form");
  form?.addEventListener("submit", event => {
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
    }
  });
});
