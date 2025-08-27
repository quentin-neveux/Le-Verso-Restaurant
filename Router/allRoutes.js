import Route from "./route.js";

export const websiteName = "Le Verso";

export const allRoutes = [
  new Route("/", "Accueil", "./pages/home.html"),
  new Route("/reserver", "Réserver", "./pages/reserver.html"),
  new Route("/carte", "La carte", "./pages/carte.html"),
  new Route("/cave", "La cave", "./pages/cave.html"),
  new Route("/galerie", "Galerie", "./pages/galerie.html"),
  new Route("/contact", "Contact", "./pages/contact.html"),
  new Route("/connexion", "Connexion", "./pages/connexion.html"),
  new Route("/inscription", "Inscription", "./pages/inscription.html"),
];

//Le titre s'affiche comme ceci : Route.titre - websitename