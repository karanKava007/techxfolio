# Karan Kava – Portfolio

Personal portfolio built with React, Vite and Tailwind CSS. No backend.

## Run it

Needs Node.js 20.19+ or 22.12+.

```bash
npm install       # once
npm run dev       # local development, http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build, http://localhost:4173
```

## Add your content

| What | Where |
| --- | --- |
| Resume | Google Drive, set by `resumeDriveId` in `src/data/personalInfo.js` |
| Projects | `src/data/projects.js` |
| Project screenshots | `public/projects/`, then set `screenshot: '/projects/sela.webp'` |
| Name, intro, contact, languages | `src/data/personalInfo.js` |
| How I build an app (the four layers) | `src/data/process.js` |
| Skills | `src/data/skills.js` |
| Work experience | `src/data/experience.js` |
| Education and certifications | `src/data/education.js` |
| Page title and search description | `index.html` |

**Resume.** The PDF is on Google Drive and must stay shared as "Anyone with the link".
To update it, open the file in Drive and choose *File information > Manage versions >
Upload new version*. The link stays the same, so the site needs no change.

**Screenshots.** Landscape images of 1280 x 800 in WebP or JPG fit best. A project
without one shows a designed placeholder.

**Project links.** Fill in `live`, `playStore` or `appStore`. Empty links stay hidden.

**Theme.** The site opens in the light theme. The header button switches to dark and the
browser remembers the choice. Colors for both are at the top of `src/index.css`.

## Deploy to Netlify

`netlify.toml` already holds the build settings.

- **From Git:** push this folder to GitHub, then in Netlify choose
  *Add new project > Import an existing project* and pick the repository.
- **By hand:** run `npm run build` and drop the `dist` folder on https://app.netlify.com/drop

Git deploys also add the canonical URL from the site address Netlify provides.

## Structure

```
public/            favicon, robots.txt, project screenshots
scripts/           prerender.mjs writes the rendered page into dist/index.html
src/
  components/      one file per section, plus shared pieces:
                   Section, ButtonLink, ResumeLinks, ProjectItem, ProjectImage, ProjectWebWork,
                   ProjectPlaceholder, AppStack (hero illustration), Icons
  data/            all editable content
  assets/fonts/    Manrope, self-hosted (license in OFL.txt)
  index.css        colors, font and animations
vite.config.js     build setup
```
