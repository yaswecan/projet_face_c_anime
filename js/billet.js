const borne = document.querySelector("#sortir-billet");
const sortie = document.querySelector("#sortie");
const modele = document.querySelector("#modele-billet");
const etat = document.querySelector("#etat-billet");

borne.addEventListener("click", () => {
  const nom = document.querySelector("#artiste-affiche").textContent;
  const heure = document.querySelector("#heure-affiche").textContent;
  const billet = modele.content.firstElementChild.cloneNode(true);

  billet.querySelector(".nom-billet").textContent = nom;
  billet.querySelector(".heure-billet").textContent = heure;
  sortie.replaceChildren(billet);
  etat.textContent = "Billet sorti pour " + nom + " à " + heure + ".";

  const retirer = billet.querySelector(".retirer");
  retirer.addEventListener("click", () => {
    billet.remove();
    etat.textContent = "Billet retiré.";
    borne.focus();
  });
});
