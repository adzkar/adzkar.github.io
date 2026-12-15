const memes = [
  {
    gif: "images/memes/duck-webcam.gif",
    poster: "images/memes/duck-webcam.png",
    alt: "A yellow duckling pops into view and stares straight into the camera.",
    captions: [
      "can you see my screen",
      "i thought you hung up",
      "this call may be recorded by a duck",
    ],
  },
  {
    gif: "images/memes/skeleton-support.gif",
    poster: "images/memes/skeleton-support.png",
    alt: "A skeleton wearing a headset turns from an old computer to look at the camera.",
    captions: [
      "please hold, i am also holding",
      "your call is important to nobody",
      "thanks for your patience",
    ],
  },
  {
    gif: "images/memes/toast-printer.gif",
    poster: "images/memes/toast-printer.png",
    alt: "An old office printer spits out slices of toast.",
    captions: ["we are experiencing a website", "ticket closed. problem still open"],
  },
  {
    gif: "images/memes/race-horse.gif",
    poster: "images/memes/race-horse.png",
    alt: "A galloping racehorse from an 1887 photo sequence runs in place on a loop.",
    captions: ["going nowhere at 300 km/h", "works on my machine"],
  },
  {
    gif: "images/memes/horse-jump.gif",
    poster: "images/memes/horse-jump.png",
    alt: "A horse in a 1887 photo sequence jumps over and over in place.",
    captions: ["nothing has been escalated", "local website still at large"],
  },
  {
    gif: "images/memes/horse-pace.gif",
    poster: "images/memes/horse-pace.png",
    alt: "A horse in a 1887 photo sequence paces in place on a loop.",
    captions: ["going nowhere at 300 km/h", "no thoughts. head empty."],
  },
  {
    gif: "images/memes/horse-walk.gif",
    poster: "images/memes/horse-walk.png",
    alt: "A horse in a 1887 photo sequence walks forward and gets nowhere.",
    captions: ["it is what it is", "nothing to see here"],
  },
  {
    gif: "images/memes/hamster-wheels.gif",
    poster: "images/memes/hamster-wheels.png",
    alt: "Two hamsters run in their wheels and get nowhere.",
    captions: ["website underthinking", "going nowhere at 300 km/h"],
  },
  {
    gif: "images/memes/cat-fall.gif",
    poster: "images/memes/cat-fall.png",
    alt: "A cat tumbles off a ledge in a looping animation.",
    captions: ["nothing has been escalated", "it is what it is"],
  },
  {
    gif: "images/memes/cat-laptop.gif",
    poster: "images/memes/cat-laptop.png",
    alt: "A cat sits on a laptop and refuses to move.",
    captions: ["have you tried turning it off and leaving", "can you see my screen"],
  },
  {
    gif: "images/memes/rick-dance.gif",
    poster: "images/memes/rick-dance.png",
    alt: "A singer in a dark blazer and striped shirt dances stiffly behind a microphone stand.",
    captions: ["we are experiencing a website", "never gonna give you a up"],
  },
  {
    gif: "images/memes/nyan-cat.gif",
    poster: "images/memes/nyan-cat.png",
    alt: "A pixel-art cat with a pastry body flies through space leaving a rainbow trail.",
    captions: ["going nowhere at 300 km/h", "website underthinking"],
  },
  {
    gif: "images/memes/talking-head.gif",
    poster: "images/memes/talking-head.png",
    alt: "A man's talking head floats inside a glass cube while a tiny figure runs in a blue box.",
    captions: [
      "talking head. head talking.",
      "same as it ever was",
      "well, how did i get here?",
      "no thoughts. head empty.",
    ],
  },
];

let index = Math.floor(Math.random() * memes.length);
let meme = memes[index];
const caption = document.getElementById("caption");

const frame = document.getElementById("meme-frame");
const description = document.getElementById("meme-description");
const toggle = document.getElementById("motion-toggle");
const prev = document.getElementById("meme-prev");
const next = document.getElementById("meme-next");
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

function show(newIndex) {
  index = (newIndex + memes.length) % memes.length;
  meme = memes[index];
  caption.textContent = meme.captions[Math.floor(Math.random() * meme.captions.length)];
  image.alt = meme.alt;
  description.textContent = meme.alt;
  toggle.hidden = false;
  playing = undefined;
  setPlaying(!reducedMotion.matches);
}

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
prev.addEventListener("click", () => show(index - 1));
next.addEventListener("click", () => show(index + 1));
reducedMotion.addEventListener("change", (event) => {
  if (event.matches) setPlaying(false);
});

frame.append(image);
prev.hidden = false;
next.hidden = false;
show(index);
