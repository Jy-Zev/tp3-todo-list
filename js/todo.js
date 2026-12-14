const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");
const bienvenue = document.querySelector("#bienvenue");
const formulaireTache = document.querySelector("#form-tache");
const nouvelleTache = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");
const deconnexion = document.querySelector("#deconnexion");

if (!username) {
  window.location.href = "login.html";
} else {
  bienvenue.textContent = `Bienvenue, ${username} !`;
}

let taches = [];
let filtreActuel = "toutes";
let minuteurMessage;

async function chargerTaches() {
  try {
    const reponse = await fetch("data/taches.json");
    if (!reponse.ok) {
      throw new Error("Impossible de charger les tâches.");
    }
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    message.textContent = "Impossible de charger les tâches.";
    message.classList.add("erreur");
  } finally {
    chargement.hidden = true;
  }
}

function afficherTaches() {
  liste.innerHTML = "";

  const tachesAffichees = taches
    .map((tache, index) => ({ ...tache, index }))
    .filter(tache => {
      if (filtreActuel === "afaire") return !tache.terminee;
      if (filtreActuel === "terminees") return tache.terminee;
      return true;
    });

  tachesAffichees.forEach(tache => {
    const li = document.createElement("li");
    const caseACocher = document.createElement("input");
    const span = document.createElement("span");

    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    caseACocher.dataset.index = tache.index;
    span.textContent = tache.texte;

    if (tache.terminee) {
      li.classList.add("terminee");
    }

    li.append(caseACocher, span);
    liste.appendChild(li);
  });

  const nbTerminees = taches.reduce((total, tache) => total + (tache.terminee ? 1 : 0), 0);
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

formulaireTache.addEventListener("submit", e => {
  e.preventDefault();
  const texte = nouvelleTache.value.trim();

  if (!texte) return;

  const existe = taches.find(tache => tache.texte.toUpperCase() === texte.toUpperCase());
  if (existe) {
    message.textContent = "Cette tâche existe déjà.";
    message.classList.remove("erreur");
    clearTimeout(minuteurMessage);
    return;
  }

  taches.push({ texte, terminee: false });
  nouvelleTache.value = "";
  afficherTaches();
  message.textContent = "Tâche ajoutée ✔";
  message.classList.remove("erreur");
  clearTimeout(minuteurMessage);
  minuteurMessage = setTimeout(() => {
    message.textContent = "";
  }, 2000);
});

liste.addEventListener("change", e => {
  if (e.target.matches('input[type="checkbox"]')) {
    const index = Number(e.target.dataset.index);
    taches[index].terminee = e.target.checked;
    afficherTaches();
  }
});

boutonsFiltre.forEach(bouton => {
  bouton.addEventListener("click", () => {
    filtreActuel = bouton.dataset.filtre;
    boutonsFiltre.forEach(element => element.classList.remove("actif"));
    bouton.classList.add("actif");
    afficherTaches();
  });
});

deconnexion.addEventListener("click", e => {
  e.preventDefault();
  bienvenue.textContent = `À bientôt, ${username} !`;
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
});

if (username) {
  chargerTaches();
}
