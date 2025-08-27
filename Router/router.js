import Route from "./route.js";   // ✅
import { allRoutes, websiteName } from "./allRoutes.js";

// Création d'une route pour la page 404 (page introuvable)
const route404 = new Route("404", "Page introuvable", "./pages/404.html");

// Fonction pour récupérer la route correspondant à une URL donnée
const getRouteByUrl = (url) => {
  let currentRoute = null;
  // Parcours de toutes les routes pour trouver la correspondance
  allRoutes.forEach((element) => {
    if (element.url == url) {
      currentRoute = element;
    }
  });
  // Si aucune correspondance n'est trouvée, on retourne la route 404
  if (currentRoute != null) {
    return currentRoute;
  } else {
    return route404;
  }
};

// Fonction pour charger le contenu de la page
const LoadContentPage = async () => {
  let path = window.location.pathname;

  // Si on ouvre index.html ou / → rediriger vers /
  if (path === "/index.html" || path === "/") {
    path = "/";
  }

  const actualRoute = getRouteByUrl(path);
  const html = await fetch(actualRoute.pathHtml).then((data) => data.text());
  document.getElementById("main-page").innerHTML = html;

  if (actualRoute.pathJS != "") {
    const scriptTag = document.createElement("script");
    scriptTag.setAttribute("type", "text/javascript");
    scriptTag.setAttribute("src", actualRoute.pathJS);
    document.body.appendChild(scriptTag);
  }

  document.title = actualRoute.title + " - " + websiteName;
};


// Fonction pour gérer les événements de routage (clic sur les liens)
const routeEvent = (event) => {
  const a = event.target.closest('a[data-link]');
  if (!a) return;                 // on ignore les autres clics
  event.preventDefault();
  window.history.pushState({}, "", a.getAttribute('href'));
  LoadContentPage();
};


// Gestion de l'événement de retour en arrière dans l'historique du navigateur
window.onpopstate = LoadContentPage;
// Assignation de la fonction routeEvent à la propriété route de la fenêtre
window.route = routeEvent;
// Chargement du contenu de la page au chargement initial
LoadContentPage();