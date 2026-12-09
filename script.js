
/* =====================================
   CONFIGURAZIONE
===================================== */

const MICHELLE_PHONE = "393928659035";

/* =====================================
   NOME PERSONALIZZATO
   Esempio: ?nome=Francesco
===================================== */

const params = new URLSearchParams(window.location.search);
const guestName = params.get("nome");

const guestElement = document.getElementById("guest-name");

if (guestName && guestElement) {
    const safeName = guestName.trim().slice(0, 40);

    if (safeName) {
        guestElement.textContent = `${safeName},`;
    }
}

/* =====================================
   MESSAGGI WHATSAPP
===================================== */

function createWhatsAppLink(message) {
    return `https://wa.me/${MICHELLE_PHONE}?text=${encodeURIComponent(message)}`;
}

const guest = guestName ? guestName.trim() : "";

const yesMessage = guest
    ? `Ciao Michelle! Sono ${guest} e confermo la mia presenza al tuo diciottesimo del 21 marzo. Non vedo l'ora di festeggiare insieme a te!`
    : `Ciao Michelle! Confermo la mia presenza al tuo diciottesimo del 21 marzo. Non vedo l'ora di festeggiare insieme a te!`;

const noMessage = guest
    ? `Ciao Michelle! Sono ${guest}. Mi dispiace, ma non potrò essere presente al tuo diciottesimo del 21 marzo. Ti auguro una bellissima festa!`
    : `Ciao Michelle! Mi dispiace, ma non potrò essere presente al tuo diciottesimo del 21 marzo. Ti auguro una bellissima festa!`;

/* =====================================
   COLLEGAMENTO PULSANTI
===================================== */

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

if (yesButton) {
    yesButton.href = createWhatsAppLink(yesMessage);
}

if (noButton) {
    noButton.href = createWhatsAppLink(noMessage);
}

/* =====================================
   STELLE ANIMATE
===================================== */

const starsContainer = document.getElementById("stars");

if (starsContainer) {
    const numberOfStars = 85;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement("span");

        star.classList.add("star");

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.animationDelay = `${Math.random() * 4}s`;
        star.style.animationDuration = `${2 + Math.random() * 4}s`;

        starsContainer.appendChild(star);
    }
}
