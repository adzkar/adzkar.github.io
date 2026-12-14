const memes = [
  {
    gif: "images/memes/duck-webcam.gif",
    poster: "images/memes/duck-webcam.png",
    alt: "A yellow duckling pops into view and stares straight into the camera.",
  },
  {
    gif: "images/memes/skeleton-support.gif",
    poster: "images/memes/skeleton-support.png",
    alt: "A skeleton wearing a headset turns from an old computer to look at the camera.",
  },
  {
    gif: "images/memes/toast-printer.gif",
    poster: "images/memes/toast-printer.png",
    alt: "An old office printer spits out slices of toast.",
  },
];

const captions = [
  "can you see my screen",
  "thanks for your patience",
  "local website still at large",
  "i thought you hung up",
  "we are experiencing a website",
  "nothing has been escalated",
];

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

const meme = pick(memes);
document.getElementById("caption").textContent = pick(captions);

const frame = document.getElementById("meme-frame");
const description = document.getElementById("meme-description");
const toggle = document.getElementById("motion-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const image = new Image(320, 200);

let playing;

function setPlaying(shouldPlay) {
  if (playing === shouldPlay) return;

  playing = shouldPlay;
  toggle.textContent = playing ? "pause" : "play";
  toggle.setAttribute("aria-label", playing ? "pause animation" : "play animation");
  image.hidden = false;
  description.hidden = true;
  image.src = playing ? meme.gif : meme.poster;
}

image.alt = meme.alt;
description.textContent = meme.alt;

image.addEventListener("error", () => {
  if (playing) {
    toggle.hidden = true;
    setPlaying(false);
    return;
  }

  image.hidden = true;
  description.hidden = false;
});

toggle.addEventListener("click", () => setPlaying(!playing));
reducedMotion.addEventListener("change", (event) => {
  if (event.matches) setPlaying(false);
});

frame.append(image);
toggle.hidden = false;
setPlaying(!reducedMotion.matches);
