# Ahmed Bahget - Portfolio

**Live site:** https://my-portfolio-seven-beta-nhm0z5sij9.vercel.app

![Portfolio home page](docs/screenshot.png)

Personal portfolio built with **Next.js 15 (App Router)**, **React 19** and **Tailwind CSS 4**. It lists my projects with live demos and GitHub links, my background, and a contact section.

## What it is

My portfolio: the projects I have built with live demos and source links, what I work with, and how to reach me. Live site: https://my-portfolio-seven-beta-nhm0z5sij9.vercel.app

## Stack

Next.js 15 (App Router), React 19, Tailwind CSS 4, Motion for the entrance animations, lucide-react for icons.

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Architecture in five lines

- `app/page.js` composes the sections; each section is a component in `app/components`.
- `app/projects` lists the projects and renders one page per entry from the same data.
- `assets/assets.js` is the single source for images and copy that repeats across sections.
- Content is static: no database, no API, nothing to configure.
- The CV behind the resume button is `public/Ahmed-Bahget-Software-Developer.pdf`.

---

## Features

- Responsive layout (mobile menu, desktop nav)
- Light / dark theme with `next-themes`
- Animations with `motion`
- Project pages with live demo and source links
- Images served through Cloudinary (`next-cloudinary`)

## Tech stack

Next.js, React, Tailwind CSS, JavaScript, ESLint, deployed on Vercel. A GitHub Actions workflow runs ESLint on every push.

## Run locally

```bash
git clone https://github.com/Ahmed-bahget/my-portfolio.git
cd my-portfolio
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run lint`, `npm run build`, `npm start`.

## Other projects

- [socially](https://github.com/Ahmed-bahget/socially): social media app (Next.js, TypeScript, Prisma)
- [Jop-Portal](https://github.com/Ahmed-bahget/Jop-Portal): MERN job portal
- [Events-Sharing-App](https://github.com/Ahmed-bahget/Events-Sharing-App): React + TypeScript events app
