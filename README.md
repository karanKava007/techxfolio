# Karan Kava – Portfolio

Personal portfolio built with Next.js, React and Tailwind CSS. No backend.

Live: https://karanxfolio.netlify.app

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install       # once
npm run dev       # local development, http://localhost:3000
npm run build     # production build in out/
npm run preview   # serve the production build, http://localhost:3000
```

## Add your content

| What | Where |
| --- | --- |
| Resume | `public/Karan_Kava_Resume.pdf` |
| Projects | `src/data/projects.js` |
| Project screenshots | `public/projects/`, then set `screenshot: '/projects/sela.webp'` |
| Name, intro, contact, languages | `src/data/personalInfo.js` |
| How I build an app (the four layers) | `src/data/process.js` |
| Skills | `src/data/skills.js` |
| Work experience | `src/data/experience.js` |
| Education and certifications | `src/data/education.js` |
| Page title, search description, Google verification | `src/data/site.js` |
| Quotes | `src/data/quotes.js` |

**Resume.** Edit `resume/resume.html`, open it in Chrome, choose *Print > Save as PDF* with
*Background graphics* on, and save it as `public/Karan_Kava_Resume.pdf`.

**Screenshots.** Landscape images of 1280 x 800 in WebP or JPG fit best. A project
without one shows a designed placeholder.

**Project links.** Fill in `live`, `playStore` or `appStore`. Empty links stay hidden.

**Theme.** The site opens in the light theme. The header button switches to dark and the
browser remembers the choice. Colors for both are at the top of `src/app/globals.css`.

## Deploy to Netlify

`netlify.toml` already holds the build settings.

- **From Git:** push this folder to GitHub, then in Netlify choose
  *Add new project > Import an existing project* and pick the repository.
- **By hand:** run `npm run build` and drop the `out` folder on https://app.netlify.com/drop

The site address in canonical URLs, the sitemap and structured data comes from Netlify, so a
custom domain is picked up on the next deploy.

## Structure

```
public/            resume PDF, share image, project screenshots
resume/            editable source of the resume PDF
src/
  app/             pages (home, resume, 404), metadata, sitemap.js, robots.js, globals.css
  components/      one file per section, plus shared pieces
  data/            all editable content
  structuredData.js  Person, website and project data for search engines
  assets/fonts/    Manrope, self-hosted (license in OFL.txt)
next.config.mjs    static export into out/
```
