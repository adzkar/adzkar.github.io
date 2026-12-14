const memes = [
  {
    gif: "images/memes/duck.gif",
    poster: "images/memes/duck.png",
    alt: "A pixel-art duck paddles across a pond with a traffic cone on its head.",
  },
  {
    gif: "images/memes/race-car.gif",
    poster: "images/memes/race-car.png",
    alt: "A tiny red race car drives in circles around a single traffic cone.",
  },
  {
    gif: "images/memes/computer.gif",
    poster: "images/memes/computer.png",
    alt: "A boxy old computer shows a loading bar that goes forward and backward.",
  },
];

const captions = [
  "no thoughts. head empty.",
  "website underthinking",
  "going nowhere at 300 km/h",
  "works on my machine",
  "nothing to see here",
  "it is what it is",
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
