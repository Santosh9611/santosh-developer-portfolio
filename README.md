# Santosh T. — Java Full Stack Developer Portfolio

A responsive, dark-themed React portfolio with motion effects, project cards, skill groups, education, and recruiter-friendly contact links.

## 1. Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

Check versions:
```bash
node -v
npm -v
```

## 2. Install and run
Extract the ZIP, open the `santosh-portfolio` folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## 3. Add your photo and résumé
- Add your professional photo as `public/profile.jpg`.
- Add your résumé PDF as `public/Santosh-Resume.pdf`.
- The portrait has an initials fallback if no photo is present.

## 4. Personal details to update
Open `src/App.jsx` and update the `profile` object:
- `email`: replace `your.email@example.com` with your real email.
- `github` and `linkedin`: verify that the profile URLs are correct.
- `resume`: keep `/Santosh-Resume.pdf` if you use the filename above.

Review the education, skills and project status text. Only mark a project as completed when its working repository/demo is ready. Replace each project GitHub link with its exact repository URL when available.

## 5. Production build
```bash
npm run build
npm run preview
```
The production files are generated in `dist/`.

## 6. Deploy
Recommended options:
- Vercel: import the GitHub repository; framework preset Vite; build command `npm run build`; output directory `dist`.
- Netlify: build command `npm run build`; publish directory `dist`.

## 7. Before sharing with recruiters
- Add a professional photo and current PDF résumé.
- Replace the email placeholder.
- Verify LinkedIn and GitHub URLs.
- Add direct repository links and live demos for completed projects.
- Add measurable project details only when you can support them (features, tests, users, performance).
- Test on mobile and desktop.
- Run `npm run build` and fix any errors.

## Stack
React 18, Vite, Tailwind CSS, Framer Motion, Lucide React, custom responsive CSS.
