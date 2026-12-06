/*
 * ============================================================
 *  RÉGLAGES DU SITE — le SEUL fichier à modifier au quotidien
 * ============================================================
 *
 *  1) Quand PlanFormation sera installé avec Tailscale Funnel,
 *     collez son adresse entre les guillemets de "inscriptionUrl".
 *     Exemple : "https://planformation.tail1234.ts.net"
 *
 *     Tant que ce champ est vide, les boutons « Inscription »
 *     affichent une fenêtre « Inscriptions bientôt ouvertes »
 *     avec le téléphone et WhatsApp de l'Institut.
 *
 *  2) L'adresse doit commencer par https:// (Tailscale Funnel
 *     fournit toujours une adresse https).
 */
window.IFB_CONFIG = {
  // Adresse de l'application PlanFormation (page d'inscription)
  inscriptionUrl: "",

  // Ouvrir PlanFormation dans un nouvel onglet (true) ou dans le même (false)
  ouvrirNouvelOnglet: false,

  // Transmettre le programme choisi à PlanFormation (?formation=licence-theologie)
  transmettreFormation: true,

  // Coordonnées affichées quand les inscriptions ne sont pas encore ouvertes
  telephone: "+229 01 64 96 23 34",
  whatsapp: "2290164962334",
  email: "contact@ifblcm.org"
};
