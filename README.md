# Abhijeet Vishal Khade · Developer Portfolio

A responsive, single-page portfolio covering AI/ML, generative AI, agentic AI and full-stack development. It includes four interactive project case studies, education, skills, experience, coding profiles and contact details.

## Local setup

Use Node.js 22 and npm. From the project directory, run

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). Stop the server with Ctrl+C. No environment variables or API keys are required.

## Resume and contact

The Resume button opens the Google Drive preview URL in `app/data.ts`. Keep the PDF accessible to anyone with the link.

The contact form validates the fields and opens a draft in the visitor's default email app. The visitor sends the message there. A direct email link is also available.

## Checks and local production preview

```sh
npm run check
npm run build
python -m http.server 3000 --bind 127.0.0.1 --directory out
```

Stop the development server first. The build writes the static website to `out/`. The last command uses Python 3 to preview it at [http://127.0.0.1:3000](http://127.0.0.1:3000).

## GitHub Pages

1. Create an empty public repository named `Abhijeetkhade11.github.io` on GitHub. Leave the README, license and .gitignore options unchecked.
2. For a new local Git repository, run these commands from the project directory.

   ```powershell
   git init -b main
   git add .
   git commit -m "Add portfolio and GitHub Pages workflow"
   git remote add origin https://github.com/Abhijeetkhade11/Abhijeetkhade11.github.io.git
   git push -u origin main
   ```

3. In the GitHub repository, open **Settings → Pages → Build and deployment**. Select **GitHub Actions** as the source.
4. Open **Actions → Publish portfolio to GitHub Pages**. If the first run failed before Pages was enabled, select **Run workflow**, choose `main` and confirm. If a run is already active, wait for it to finish.
5. After the deploy job succeeds, open [the portfolio](https://abhijeetkhade11.github.io/).

The workflow builds and publishes `out/` on every push to `main`. It uses the base path reported by GitHub Pages, so a project repository named `portfolio` would publish under `/portfolio/`. Commit the source files and workflow. Git ignores the generated output.

## Stack and structure

Next.js App Router, React, strict TypeScript, Tailwind CSS, Framer Motion and Lucide React. Inter is bundled locally. The animated particle field uses Canvas and honors reduced-motion preferences. The theme toggle stores the selection in the browser.

- `app/layout.tsx` — metadata, typography and initial theme
- `app/page.tsx` — server entry point
- `app/data.ts` — project details, links, education and skills
- `app/portfolio.tsx` — navigation, sections, dialogs and contact form
- `app/field.tsx` — interactive hero animation
- `app/style.css` — responsive layout and theme colors
- `app/favicon.ico` — browser icon
- `.github/workflows/pages.yml` — GitHub Pages build and publishing workflow
- `package-lock.json` — reproducible dependency versions

