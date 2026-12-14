# adzkar.github.io

A small homepage that picks a meme and a caption independently each time it loads.

## Local preview

Run this from the repository root and open `http://localhost:8000/`.

```sh
python3 -m http.server 8000
```

## Edit the homepage

- Edit the `captions` array in [home.js](home.js) to add or change captions.
- To add a meme, put a looping GIF and a matching static PNG in
  [images/memes/](images/memes/) and add their relative paths and descriptive alt
  text to `memes` in [home.js](home.js). Use 320 × 200 pixels for both files.
- If you change the JavaScript-free default, update the image, alt text, and
  default caption in [index.html](index.html).

## Asset provenance

The duck with a traffic cone, the race car circling a cone, and the computer
with a stubborn loading bar are original pixel-art drawings made locally with
Python and Pillow for this homepage. Each PNG is a frame from its matching GIF.
All six files are distributed under the repository's [MIT license](LICENSE).

## GitHub Pages

GitHub Pages publishes from the root of `master`. Preview changes on a feature
branch and open a pull request into `master`. Merging after owner approval
triggers publication. No build command or runtime installation is required.
