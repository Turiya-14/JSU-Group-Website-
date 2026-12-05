# Gallery: how to add real photos and videos

The gallery (`gallery.html`) is built from one file, **`js/gallery-data.js`**. Adding real media means editing that file only. The homepage film strip (`index.html#gallery`) is plain HTML: swap its frames by hand (see the end of this note).

## 1. Put the files in place

```
assets/gallery/
  projects/      water supply, roads, national highway, bridges/VUP, civil works
  plant/         equipment, RMC plant, hot mix, crusher/aggregates, washed sand
  corporate/     head office, fort-sign cabins, reception, leadership, teams
  videos/        MP4 files and their poster images
  social/        humanitarian and community work (with permission)
```

- **Photos:** 2400px on the long edge, saved twice: WebP (quality ~78) and a JPG fallback (quality ~80), each ideally under 450 KB. Name them plainly: `pipeline-trench-01.jpg` / `.webp`.
- **Video (MP4):** H.264, 1920×1080, under 25 MB, with a poster JPG (the first good frame) at 1600px wide.
- **YouTube:** only the video ID is needed (the part after `v=`). It loads from `youtube-nocookie.com`, and only when someone clicks play.
- Real JSU media only. Licensed stock may be used **temporarily**, but it must stay `isPlaceholder: true` and must never be captioned as a JSU site, person, machine or completed work.

## 2. Add an item to `js/gallery-data.js`

Each entry in `window.JSU_GALLERY` is one frame. A real photo:

```js
{ category: 'projects', type: 'image',
  src: 'assets/gallery/projects/pipeline-trench-01.jpg',
  caption: 'Pipeline trench, water supply works',
  credit: 'Photo: JSU',
  isPlaceholder: false, verified: true },
```

An MP4 video:

```js
{ category: 'videos', type: 'video',
  src: 'assets/gallery/videos/drone-site-01.mp4',
  poster: 'assets/gallery/videos/drone-site-01.jpg',
  caption: 'Drone pass over the site', credit: 'Video: JSU',
  isPlaceholder: false, verified: true },
```

A YouTube video:

```js
{ category: 'videos', type: 'video', youtube: 'VIDEO_ID',
  poster: 'assets/gallery/videos/progress-02.jpg',
  caption: 'Construction progress update', credit: 'JSU on YouTube',
  isPlaceholder: false, verified: true },
```

Categories: `projects`, `plant`, `corporate`, `videos`, `social`. The tab names and their descriptions (approved copy) are in `window.JSU_GALLERY_CATEGORIES` at the top of the same file.

## 3. Swap a placeholder for a real photo

1. Find the placeholder line, e.g. `ph('projects', 'water supply works', 'water', 'navy'),`.
2. Replace the whole line with a real entry as in step 2.
3. Write the caption from what the photo actually shows. Set `verified: true` only after the client confirms it.
4. Open `gallery.html` and check the frame and the lightbox.

Placeholders (`isPlaceholder: true`) show a "Representative" corner tag and the credit line "Representative placeholder, not a JSU photograph."

## 4. The homepage film strip

In `index.html`, find `<!-- @SECTION gallery -->`. Each `<li class="film__frame">` holds one frame. To show a real photo, replace the frame's `<span class="frame__ph …">…</span>` with:

```html
<img class="frame__img" src="assets/gallery/projects/pipeline-trench-01.jpg" alt="" loading="lazy" decoding="async">
```

then remove its `<span class="frame__tag">Representative</span>` and set the label text to the real caption. Keep eight frames so the loop stays even.

## Top priority: the office

The head office itself is a strong, real asset (see `docs/media-needed.md`, items 17–19): the **fort-sign cabins**, the **reception wall** and the **building**. They belong in the Corporate tab first.
