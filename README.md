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
| Resume | Save it as `public/Karan_Kava_Resume.pdf` |
| Projects | `src/data/projects.js` |
| Project screenshots | `public/projects/`, then set `screenshot: '/projects/sela.webp'` |
| Name, intro, contact, languages | `src/data/personalInfo.js` |
| How I build an app (the four layers) | `src/data/process.js` |
| Skills | `src/data/skills.js` |
| Work experience | `src/data/experience.js` |
| Education and certifications | `src/data/education.js` |
| Page title and search description | `index.html` |

**Resume.** The build checks that the PDF exists. Until it does, the site shows
"Request Resume", which opens an email to you. Once the file is there, the next build
shows "Download Resume". To update it later, replace the file and redeploy.

**Screenshots.** Portrait images of about 800 x 1000 in WebP or JPG fit best. A project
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
public/            favicon, robots.txt, resume, project screenshots
scripts/           prerender.mjs writes the rendered page into dist/index.html
src/
  components/      one file per section, plus shared pieces:
                   Section, ButtonLink, ResumeLink, ProjectCard,
                   ProjectPlaceholder, AppStack (hero illustration), Icons
  data/            all editable content
  assets/fonts/    Manrope, self-hosted (license in OFL.txt)
  index.css        colors, font and animations
vite.config.js     build setup and the resume check
```
