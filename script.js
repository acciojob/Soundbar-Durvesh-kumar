const sounds = [
    "applause",
    "boo",
    "gasp",
    "tada",
    "victory",
    "wrong"
];

const buttons = document.getElementById("buttons");

let currentAudio = null;

function stopSounds() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
}

sounds.forEach((sound) => {
    const btn = document.createElement("button");

    btn.classList.add("btn");
    btn.innerText = sound;

    btn.addEventListener("click", () => {
        stopSounds();

        currentAudio = new Audio(`sounds/${sound}.mp3`);
        currentAudio.play().catch(console.error);
    });

    buttons.appendChild(btn);
});

const stopBtn = document.createElement("button");

stopBtn.classList.add("stop");
stopBtn.innerText = "Stop";

stopBtn.addEventListener("click", stopSounds);

buttons.appendChild(stopBtn);