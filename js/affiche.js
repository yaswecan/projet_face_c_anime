const boutons = document.querySelectorAll(".choisir");
const affiche = document.querySelector("#affiche");

function montrerConcert(bouton) {
  const ligne = bouton.closest(".concert");
  const nom = ligne.querySelector(".artiste").textContent;
  const heure = ligne.querySelector("strong").textContent;
  const genre = ligne.querySelector("small").textContent;

  affiche.querySelector("#artiste-affiche").textContent = nom;
  affiche.querySelector("#heure-affiche").textContent = heure;
  affiche.querySelector("#genre-affiche").textContent = genre;

  affiche.dataset.visuel = ligne.dataset.visuel;

  boutons.forEach((autre) => {
    const actif = autre === bouton;
    autre.setAttribute("aria-pressed", String(actif));
  });
}

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => montrerConcert(bouton));
});

// Lire aussi la première ligne dès l’ouverture de la page.
montrerConcert(boutons[0]);
