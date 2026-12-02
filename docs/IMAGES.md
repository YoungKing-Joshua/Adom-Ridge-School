# Image system (Pixabay)

## Goal
Every image slot on the site is filled with a fitting, locally stored placeholder photo, without me downloading anything by hand, and without exhausting the Pixabay API quota. Replacing a placeholder with a school's real photo later must be as simple as dropping a file in with the same name.

## Principles
- The API is used at build or dev time by a script. Visitors never touch it. The site only ever references local files in `public/images/`.
- Pixabay's terms require images to be downloaded and served from our own server rather than hotlinked. Check the current Pixabay API documentation for rate limits and usage rules before implementing, and follow them.
- Be frugal. Total requests for a full site should be a small fraction of any hourly limit.

## Design of the pipeline (you decide the details)
- A manifest (JSON or TS under `content/`) lists every image slot with: a stable filename (for example `hero-main`, `stage-primary`, `gallery-1`), orientation or aspect ratio, minimum size, alt text, and a specific search query.
- A script (for example `scripts/fetch-images.mjs`, run via an npm script) fills the slots:
  - one search request per slot, selecting the best result locally by orientation, resolution, tags and relevance, rather than making repeated requests
  - download the chosen image once into `public/images/`
  - record the Pixabay image id, author and page URL in a lock/credits file
  - skip any slot that already has a file, so re-running costs zero requests
  - keep a small local cache of search responses, and respect the API's rate-limit headers with pacing and backoff; never retry in a tight loop
  - support `--only slot-name` and `--refresh slot-name` to redo one slot without touching the rest
- Do not use `NEXT_PUBLIC_` for the key. Never print it.
- Images are optimised through `next/image`, with sensible `sizes`, and above-the-fold images prioritised.

## Choosing images that fit
Pixabay is generic stock, so queries matter. Prefer specific, context-appropriate queries such as "african children classroom", "black students uniform school", "african teacher with pupils", "primary school pupils reading", "school science laboratory students", "children playing playground africa". Avoid generic "school" queries. Reject results that are clearly the wrong setting (for example, snowy campuses or Western-looking kindergartens), watermarked graphics, or illustrations when a photo is wanted. Where nothing suitable exists, say so in the summary and leave a clean, designed fallback instead of a bad image.

## Credits
Maintain a credits file listing each image's author and source. Include a small "Image credits" link in the footer or on a credits page.

## Realism note
These are placeholders. In the README, state clearly that real client photos should replace them before launch.
