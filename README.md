# Jowie's Gift, Events Decoration and Juices

A static website for Jowie's in Uganda. It is plain HTML, CSS and a little JavaScript. There is no build step and no server code.

The site is meant to be hosted on GitHub Pages. Every link and media path is relative, so it also works when the site is opened from a project folder such as `https://username.github.io/jowies-gift/`.

## Pages

- `index.html` — Home
- `flowers.html` — Flowers and rose bouquets
- `gifts.html` — Gifts, money bouquets and money cakes
- `cakes.html` — Celebration cakes
- `decorations.html` — Event decorations
- `juices.html` — Fresh juices
- `gallery.html` — Photos and videos
- `contact.html` — WhatsApp, calls and location

## Details to edit later

**Phone, WhatsApp and location** live in `assets/js/site-config.js`.

Change this line when the full address is ready:

```js
location: "Near Christina Guest House",
```

The same location text is also written into the HTML as a fallback, inside elements marked `data-location`. If you edit the address, update those lines too, or rely on the JavaScript file after the page loads. The phone number used in links is `+256706324949` (`0706324949`).

**Logo.** The header and footer use `assets/logo.svg`. Replace that file, or change `logo` in `assets/js/site-config.js` to a new relative path such as `assets/logo.png`.

**Photos and videos.** Add new gallery items in `assets/js/media.js`. Put image files in `assets/img/`, videos in `assets/video/`, and poster frames in `assets/posters/`. Decorations and juices pages also have HTML comments marking where extra photos can be added.

**Google Business Profile.** After the GitHub Pages address is known, paste the full site URL into the Open Graph tags if a preview needs an absolute image URL. The pages already include a title, a meta description, an Open Graph image (`assets/img/og-image.jpg`) and LocalBusiness structured data with the phone number.

## Preview locally

From this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository settings, open Pages and publish from the `main` branch, root folder.
3. The `.nojekyll` file keeps GitHub from ignoring folders that start with an underscore. None are required today.

Do not add prices, reviews or staff names unless the owner supplies them.
