const scene = document.querySelector("#scene");
const bouton = document.querySelector("#interrupteur");
const texte = document.querySelector("#libelle-scene");

bouton.addEventListener("click", () => {
  const allumee = scene.classList.toggle("allumee");
  bouton.setAttribute("aria-pressed", String(allumee));

  if (allumee) {
    texte.textContent = "Éteindre la scène";
  } else {
    texte.textContent = "Allumer la scène";
  }
});
