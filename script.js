const openings = [
    {
        side: "White",
        name: "Italian Game",
        description: "A classical opening focused on rapid development and attacking chances.",
        message: "Control the centre before launching your attack."
    },
    {
        side: "White",
        name: "London System",
        description: "A reliable setup that can be played against almost anything.",
        message: "Simple, solid and deadly."
    },
    {
        side: "White",
        name: "Queen's Gambit",
        description: "Offer a pawn to gain central control.",
        message: "A champion's choice."
    },
    {
        side: "White",
        name: "Vienna Game",
        description: "An aggressive alternative to the Ruy Lopez.",
        message: "Prepare for exciting tactics!"
    },
    {
        side: "Black",
        name: "Sicilian Defense",
        description: "The most popular response to 1.e4.",
        message: "Counterattack from move one."
    },
    {
        side: "Black",
        name: "French Defense",
        description: "A solid defence that challenges White's centre.",
        message: "Patience wins games."
    },
    {
        side: "Black",
        name: "Caro-Kann Defense",
        description: "Strong structure and long-term plans.",
        message: "Solid as a rock."
    },
    {
        side: "Black",
        name: "King's Indian Defense",
        description: "Allow White the centre before striking back.",
        message: "Attack from the shadows."
    }
];
const spinButton = document.getElementById("spinButton");
const openingName = document.getElementById("openingName");
const openingDescription = document.getElementById("openingDescription");
const openingMessage = document.getElementById("openingMessage");
const liveStatus = document.getElementById("liveStatus");
const sideInputs = document.querySelectorAll('input[name="side"]');
let spinning = false;

spinButton.addEventListener("click", spin);

function spin(){
    if(spinning) return;
    spinning = true;
    spinButton.setAttribute("aria-disabled", "true");
    spinButton.classList.add("is-spinning");
    spinButton.querySelector(".button-label").textContent = "Finding opening";
    openingName.classList.add("spinning");
    openingDescription.textContent = "Choosing from the strongest possibilities...";
    openingMessage.textContent = "";
    liveStatus.textContent = "";

    sideInputs.forEach(input => input.disabled = true);

    const selectedSide = document.querySelector('input[name="side"]:checked').value;
    const pool = selectedSide === "Both"
        ? openings
        : openings.filter(opening => opening.side === selectedSide);
    const winner = pool[Math.floor(Math.random() * pool.length)];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finishSpin = () => {
        openingName.textContent = winner.name;
        openingDescription.textContent = winner.description;
        openingMessage.textContent = winner.message;
        openingName.classList.remove("spinning");
        spinButton.removeAttribute("aria-disabled");
        spinButton.classList.remove("is-spinning");
        spinButton.querySelector(".button-label").textContent = "Spin again";
        sideInputs.forEach(input => input.disabled = false);
        liveStatus.textContent = `Your opening is ${winner.name}. ${winner.description} ${winner.message}`;
        spinning = false;
    };

    if (reduceMotion) {
        setTimeout(finishSpin, 250);
        return;
    }

    const animation = setInterval(() => {
        const random = pool[Math.floor(Math.random() * pool.length)];
        openingName.textContent = random.name;
    }, 80);

    setTimeout(() => {
        clearInterval(animation);
        finishSpin();
    }, 1800);
}