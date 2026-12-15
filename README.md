# adzkar.github.io

A small homepage.

## Edit the homepage

- Each meme in [home.js](home.js) has its own `captions` list. Edit it to add or
  change the captions that fit that meme; one is picked at random.
- To add a meme, put a looping GIF and a matching static PNG in
  [images/memes/](images/memes/) and add their relative paths, descriptive alt
  text and a few `captions` to `memes` in [home.js](home.js). Use 320 × 200 pixels for both files.
- The `prev` and `next` buttons step through `memes` in order and wrap around.
  Each press also picks a new caption from the new meme's own list.
- The repo list is plain HTML in the `repos` list of [index.html](index.html).
  Edit the links and one-line descriptions there; no script is involved.
- If you change the JavaScript-free default, update the image, alt text, and
  default caption in [index.html](index.html).
