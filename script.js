// script.js — interactions légères, sans bibliothèque.

// Menu mobile
const burger = document.getElementById("burger");
const links = document.querySelector(".nav-links");
if (burger) burger.addEventListener("click", () => links.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach((a) =>
  a.addEventListener("click", () => links.classList.remove("open"))
);

// Révélations au défilement
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Année dans le pied de page
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();

// ---- Paiement Stripe ----
// Mettez ici l'adresse de votre moteur (ex. "https://api.vivier.fr").
// Laissez vide pour utiliser à la place un lien de paiement Stripe direct (LIEN_STRIPE).
const API_BASE = "";
const LIEN_STRIPE = "https://buy.stripe.com/test_4gMdRb0H2elub3e94x9oc00"; // lien de paiement Stripe (mode test) — recréer en mode Live pour la prod

const subscribe = document.getElementById("subscribe");
if (subscribe) {
  subscribe.addEventListener("click", async () => {
    // Option sans code : on redirige vers le lien de paiement Stripe
    if (!API_BASE && LIEN_STRIPE) { window.location.href = LIEN_STRIPE; return; }
    if (!API_BASE) { window.location.href = "mailto:contact@vivier.fr?subject=Abonnement%20Vivier"; return; }
    // Option intégrée : on demande au moteur de créer la page de paiement
    subscribe.disabled = true;
    subscribe.textContent = "Redirection…";
    try {
      const res = await fetch(API_BASE + "/paiement/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({})
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else throw new Error("pas d'URL");
    } catch (e) {
      subscribe.disabled = false;
      subscribe.textContent = "S'abonner";
      alert("Le paiement est momentanément indisponible. Écrivez-nous à contact@vivier.fr");
    }
  });
}
