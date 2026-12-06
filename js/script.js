/* Institut Biblique Lumière du Christ dans le Monde — comportement du site */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var cfg = window.IFB_CONFIG || {};

  /* ---------- Année du pied de page ---------- */
  var annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu");
  function fermerMenu() {
    if (!menu) return;
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Ouvrir le menu");
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var ouvert = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(ouvert));
      toggle.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) fermerMenu();
    });
  }

  /* ---------- Lien actif dans le menu ---------- */
  var liens = Array.prototype.slice.call(document.querySelectorAll('.menu a[href^="#"]:not(.btn)'));
  if ("IntersectionObserver" in window && liens.length) {
    var obsMenu = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) {
        if (!en.isIntersecting) return;
        liens.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    liens.forEach(function (a) {
      var s = document.querySelector(a.getAttribute("href"));
      if (s) obsMenu.observe(s);
    });
  }

  /* ---------- Apparition au défilement ---------- */
  var blocs = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    blocs.forEach(function (b) { obs.observe(b); });
  } else {
    blocs.forEach(function (b) { b.classList.add("visible"); });
  }

  /* ---------- Inscription : redirection vers PlanFormation ---------- */
  function adresseValide(url) {
    try {
      var u = new URL(url);
      return u.protocol === "https:";   // refuse http:, javascript:, etc.
    } catch (e) { return false; }
  }

  function adresseInscription(formation) {
    var u = new URL(cfg.inscriptionUrl);
    if (formation && cfg.transmettreFormation) u.searchParams.set("formation", formation);
    u.searchParams.set("source", "site-ifblcm");
    return u.toString();
  }

  var modal = document.getElementById("modal-bientot");
  var dernierFocus = null;

  function ouvrirModal(formation) {
    if (!modal) return;
    var wa = document.getElementById("modal-wa");
    var tel = document.getElementById("modal-tel");
    var num = (cfg.whatsapp || "2290164962334").replace(/\D/g, "");
    var msg = "Bonjour, je souhaite m'inscrire à l'Institut Biblique Lumière du Christ" +
      (formation ? " (programme : " + formation.replace(/-/g, " ") + ")" : "") + ".";
    if (wa) wa.href = "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
    if (tel && cfg.telephone) tel.href = "tel:" + cfg.telephone.replace(/[^\d+]/g, "");
    dernierFocus = document.activeElement;
    modal.hidden = false;
    modal.querySelector(".modal-close").focus();
  }
  function fermerModal() {
    if (!modal) return;
    modal.hidden = true;
    if (dernierFocus) dernierFocus.focus();
  }
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest(".modal-close")) fermerModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) fermerModal();
    });
  }

  document.querySelectorAll(".js-inscription").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var formation = btn.getAttribute("data-formation") || "";
      e.preventDefault();
      if (cfg.inscriptionUrl && adresseValide(cfg.inscriptionUrl)) {
        var cible = adresseInscription(formation);
        if (cfg.ouvrirNouvelOnglet) window.open(cible, "_blank", "noopener");
        else window.location.assign(cible);
      } else {
        ouvrirModal(formation);
      }
    });
  });
})();
