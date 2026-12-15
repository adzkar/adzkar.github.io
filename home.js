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
  {
    gif: "images/memes/race-horse.gif",
    poster: "images/memes/race-horse.png",
    alt: "A galloping racehorse from an 1887 photo sequence runs in place on a loop.",
  },
  {
    gif: "images/memes/horse-jump.gif",
    poster: "images/memes/horse-jump.png",
    alt: "A horse in a 1887 photo sequence jumps over and over in place.",
  },
  {
    gif: "images/memes/horse-pace.gif",
    poster: "images/memes/horse-pace.png",
    alt: "A horse in a 1887 photo sequence paces in place on a loop.",
  },
  {
    gif: "images/memes/horse-walk.gif",
    poster: "images/memes/horse-walk.png",
    alt: "A horse in a 1887 photo sequence walks forward and gets nowhere.",
  },
  {
    gif: "images/memes/hamster-wheels.gif",
    poster: "images/memes/hamster-wheels.png",
    alt: "Two hamsters run in their wheels and get nowhere.",
  },
  {
    gif: "images/memes/cat-fall.gif",
    poster: "images/memes/cat-fall.png",
    alt: "A cat tumbles off a ledge in a looping animation.",
  },
  {
    gif: "images/memes/cat-laptop.gif",
    poster: "images/memes/cat-laptop.png",
    alt: "A cat sits on a laptop and refuses to move.",
  },
  {
    gif: "images/memes/rick-dance.gif",
    poster: "images/memes/rick-dance.png",
    alt: "A singer in a dark blazer and striped shirt dances stiffly behind a microphone stand.",
  },
  {
    gif: "images/memes/nyan-cat.gif",
    poster: "images/memes/nyan-cat.png",
    alt: "A pixel-art cat with a pastry body flies through space leaving a rainbow trail.",
  },
];

const captions = [
  "can you see my screen",
  "thanks for your patience",
  "local website still at large",
  "i thought you hung up",
  "we are experiencing a website",
  "nothing has been escalated",
  "please hold, i am also holding",
  "this call may be recorded by a duck",
  "have you tried turning it off and leaving",
  "your call is important to nobody",
  "ticket closed. problem still open",
  "no thoughts. head empty.",
  "works on my machine",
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
setPlaying(!reducedMotion.matches);
