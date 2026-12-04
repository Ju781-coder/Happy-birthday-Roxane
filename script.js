
/* ==================================
   1. RÉCUPÉRER LES ÉLÉMENTS HTML
================================== */

// Les trois scènes
const accueil = document.getElementById("accueil");
const cadeau = document.getElementById("cadeau");
const fin = document.getElementById("fin");

// Les boutons
const surpriseBtn = document.getElementById("surpriseBtn");
const finalBtn = document.getElementById("finalBtn");
const replayBtn = document.getElementById("replayBtn");

// La musique
const musicBtn = document.getElementById("musicBtn");
const birthdayMusic = document.getElementById("birthdayMusic");

// Le conteneur des confettis
const confettiContainer = document.getElementById("confetti-container");


/* ==================================
   2. FONCTION POUR CHANGER DE SCÈNE
================================== */

function changerScene(scene) {

    // Cacher toutes les scènes
    accueil.classList.remove("active");
    cadeau.classList.remove("active");
    fin.classList.remove("active");

    // Afficher uniquement la scène demandée
    scene.classList.add("active");

    // Revenir en haut de la page
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ==================================
   3. BOUTON SURPRISE
================================== */

surpriseBtn.addEventListener("click", function() {

    // Passer à la scène du cadeau
    changerScene(cadeau);

    // Lancer les confettis
    lancerConfettis();

});


/* ==================================
   4. BOUTON DU MESSAGE FINAL
================================== */

finalBtn.addEventListener("click", function() {

    // Afficher la dernière scène
    changerScene(fin);

    // Lancer encore quelques confettis
    lancerConfettis();

});


/* ==================================
   5. BOUTON POUR RECOMMENCER
================================== */

replayBtn.addEventListener("click", function() {

    // Retourner à l'accueil
    changerScene(accueil);

});


/* ==================================
   6. FONCTION DES CONFETTIS
================================== */

function lancerConfettis() {

    // Supprimer les anciens confettis
    confettiContainer.innerHTML = "";

    // Les couleurs possibles
    const couleurs = [
        "#35d9ff",
        "#ffd66b",
        "#ffffff",
        "#ff75c3",
        "#7c83ff"
    ];

    // Créer 90 confettis
    for (let i = 0; i < 90; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        // Position horizontale aléatoire
        confetti.style.left = Math.random() * 100 + "vw";

        // Couleur aléatoire
        confetti.style.backgroundColor =
            couleurs[Math.floor(Math.random() * couleurs.length)];

        // Durée légèrement différente
        confetti.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        // Ajouter le confetti à la page
        confettiContainer.appendChild(confetti);

    }

    // Nettoyer après 5 secondes
    setTimeout(function() {
        confettiContainer.innerHTML = "";
    }, 5000);

}


/* ==================================
   7. BOUTON DE MUSIQUE
================================== */

let musiqueEnCours = false;

musicBtn.addEventListener("click", function() {

    if (musiqueEnCours === false) {

        birthdayMusic.play()
            .then(function() {

                musiqueEnCours = true;
                musicBtn.textContent = "♫ Couper la musique";

            })
            .catch(function() {

                musicBtn.textContent = "Fichier audio introuvable";

            });

    } else {

        birthdayMusic.pause();

        musiqueEnCours = false;
        musicBtn.textContent = "♫ Activer la musique";

    }

});
