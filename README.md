# Two of Us — band website

A small static site built with [Eleventy](https://www.11ty.dev/), editable by both band members through a built-in admin panel ([Decap CMS](https://decapcms.org/)) at `/admin`.

## Running it locally

```
npm install
npm run serve
```

Then open http://localhost:8080

## Project structure

The site is bilingual: **Czech is the default** (served at the root URLs, e.g. `/o-nas/`), and English lives under `/en/` (e.g. `/en/about/`). Each page template (`about.njk`, `music.njk`, etc.) builds both language versions from one file using Eleventy's pagination feature — there's no duplicate set of English templates to maintain.

- `src/` — all site content and templates
  - `_data/site.json` — band name, social links, featured videos, photo gallery, plus an `en` and a `cs` block for all translatable bio/story text
  - `_data/locales.json` — URL structure and every UI string (buttons, nav labels, etc.) for each language
  - `_data/repertoire.json` — the "what we play" artist list on the About page
  - `concerts/*.md` — one file per show (past or upcoming), with both `title`/`titleCs` and `blurb`/`blurbCs` fields
  - `about.njk`, `music.njk`, `concerts.njk`, `contact.njk`, `index.njk` — the five pages (each generates both language versions)
  - `assets/images/` — photos and logo files
- `public/admin/` — the Decap CMS admin panel (config + login page)

The language switcher (flag icons in the header) always links to the equivalent page in the other language, not just the homepage.

## Deploying to Netlify (one-time setup)

1. Push this project to a new GitHub repository (one of you will need a free GitHub account for this one-time step — after that, neither of you needs GitHub again).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project** → connect the GitHub repo.
3. Netlify should auto-detect the build settings from `netlify.toml` (build command `npm run build`, publish directory `_site`). Click **Deploy**.
4. Once deployed, go to **Site settings → Identity** and click **Enable Identity**.
5. Under Identity → **Registration**, set it to **Invite only** (so random people can't sign up as editors).
6. Under Identity → **Services**, enable **Git Gateway**.
7. Go to the **Identity** tab (top-level, not settings) and click **Invite users** — enter your bandmate's email (and your own, if you want a separate login). They'll get an email with a link to set a password.
8. Once they click the invite link and set a password, they can go to `yoursite.netlify.app/admin` (or your custom domain + `/admin`) any time to edit concerts, photos, bio text, etc. — changes are saved automatically as commits and the site rebuilds itself within a minute or two.

## Custom domain (later)

In Netlify: **Site settings → Domain management → Add a custom domain**, then follow Netlify's instructions for pointing your domain's DNS to Netlify (usually a couple of DNS records at your domain registrar). Netlify also provides free HTTPS automatically once that's set up.

**Important:** once you have a real domain, update the `"url"` field in `src/_data/site.json` (currently a placeholder) to your actual domain. It's used for social share previews (Open Graph/Twitter cards) and search engine structured data — until it's updated, links shared on Facebook/Instagram/WhatsApp will point back to the placeholder.

## The extras

- **Animated hero video**: the homepage header is a muted looping video clip (real concert footage) instead of a static photo, with a sound toggle in the top corner. Source files are `src/assets/video/hero-loop.mp4`/`.webm`; replace them with any new footage the same way (trim, mute, compress with ffmpeg) if you want to swap it later.
- **"Name That Tune" game** (`/hra/` in Czech, `/en/game/` in English): a 5-question quiz using short clips from your own recordings (`src/_data/game.json` + `src/assets/audio/`). Add more questions by adding entries to that file and dropping a new clip in the audio folder — each needs an `audio` path, the correct `answer`, and 4 `options` (including the correct one).
- **Psychedelic animated background**: a slow-drifting color wash behind every page, sampled from the hero photo's stage-lighting palette, with frosted-glass content panels on top so text stays legible. Colors live in `src/assets/css/style.css` under `--psych-*` variables if you ever want to retune them.
- Both the hero video and background animation respect visitors' "reduce motion" OS setting automatically.

## Editing concerts

Each concert is a small file with a title, date, venue, address, and short description — each of those in both English and Czech — editable either via `/admin` (recommended, no technical knowledge needed) or directly as Markdown files in `src/concerts/`. Shows are automatically sorted into "Upcoming" and "Past" based on today's date — no manual work needed when a show's date passes.

## Contact form

The contact page uses [Netlify Forms](https://docs.netlify.com/forms/setup/) — submissions show up automatically in your Netlify dashboard under **Forms**, no extra setup needed once deployed.
