const formulaire = document.querySelector("#formulaire");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";
const longueurValide = password => password.length >= 8;

passwordInput.addEventListener("input", () => {
  erreurPassword.textContent = longueurValide(passwordInput.value)
    ? ""
    : "Le mot de passe doit contenir au moins 8 caractères.";
});

function verifierSaisie(username, password) {
  if (!username.trim() || !password.trim()) {
    throw new Error("Veuillez remplir tous les champs.");
  }
  if (!longueurValide(password)) {
    throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  }
}

function verifierConnexion(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === MOT_DE_PASSE) {
        resolve(true);
      } else {
        reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
      }
    }, 1500);
  });
}

formulaire.addEventListener("submit", async e => {
  e.preventDefault();
  message.textContent = "";

  try {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    verifierSaisie(username, password);
    bouton.disabled = true;
    bouton.textContent = "Connexion…";
    await verifierConnexion(username, password);
    window.location.href = `todo.html?username=${encodeURIComponent(username)}`;
  } catch (erreur) {
    message.textContent = erreur.message;
  } finally {
    bouton.disabled = false;
    bouton.textContent = "Se connecter";
  }
});
