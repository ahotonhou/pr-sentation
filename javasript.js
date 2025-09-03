function afficher(){
    let p=parseFloat(document.getElementById("montant").value);
    let t=parseFloat(document.getElementById("taux").value);
    let d=parseFloat(document.getElementById("Durée").value);
   if(p<0){
    alert("valeur hors plage veuillez entrer une valeur positive pour le montant");
    return;
   }
   if(t<0){
    alert("valeur hors plage veuillez entrer une valeur positive pour le taux");
    return;
   }
   if(d<0){
    alert("valeur hors plage veuillez entrer une valeur positive pour la durée");
    return;
   }
   let r=(t/100)/12;
   let n=d*12;
   let M = p*(r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);
   document.getElementById("afficher").textContent=M;

}


function validerformulaire() {
    event.preventDefault(); // empêche l'envoi classique

    let isValid = true;

    // Réinitialiser les erreurs et styles
    document.querySelectorAll(".error").forEach(e => e.textContent = "");
    document.querySelectorAll("input, textarea").forEach(champ => champ.classList.remove("invalid"));

    // Récupérer les champs
    const prenom = document.getElementById("prenom");
    const nom = document.getElementById("nom");
    const sujet = document.getElementById("sujet");
    const message = document.getElementById("message");

    // Vérification du prénom
    if (prenom.value.trim() === "") {
        afficherErreur(prenom, "Veuillez entrer votre prénom.");
        isValid = false;
    }

    // Vérification du nom
    if (nom.value.trim() === "") {
        afficherErreur(nom, "Veuillez entrer votre nom.");
        isValid = false;
    }

    // Vérification du sujet
    if (sujet.value.trim() === "") {
        afficherErreur(sujet, "Veuillez entrer un sujet.");
        isValid = false;
    }

    // Vérification du message
    if (message.value.trim() === "") {
        afficherErreur(message, "Veuillez écrire un message.");
        isValid = false;
    } else if (message.value.trim().length < 10) {
        afficherErreur(message, "Votre message doit contenir au moins 10 caractères.");
        isValid = false;
    }

    // Si tout est correct
    if (isValid) {
        alert(`Merci ${prenom.value}, votre message à été envoyé !`);
        document.getElementById("contactForm").reset();
    }

    return false; // empêche le rechargement
}

// Fonction pour afficher une erreur
function afficherErreur(champ, message) {
    let errorSpan = champ.parentNode.querySelector(".error");
    if (!errorSpan) {
        errorSpan = document.createElement("span");
        errorSpan.className = "error";
        champ.parentNode.appendChild(errorSpan);
    }
    errorSpan.textContent = message;


    // Ajouter la classe CSS "invalid"
    champ.classList.add("invalid");
}
