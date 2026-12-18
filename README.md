# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Tejal Mayekar — portfolio

Single-page developer portfolio: hero, about, education, skills, experience, projects, achievements, coding profiles and a contact form.

### Run locally

```sh
bun install        # or npm i
cp .env.example .env   # fill in the backend values (already present when opened in Lovable)
bun run dev        # http://localhost:8080
bun run test       # contact form rule tests
```

### Deploy

Publish from the Lovable editor (Publish button). The contact form needs the Lovable Cloud backend this project is connected to.

### Editing content

- **Text, links, projects, skills:** `src/lib/portfolio-data.ts`.
- **Profile photo:** upload the photo in the Lovable chat, or set `profile.photoUrl` in `src/lib/portfolio-data.ts` to an image URL. Until then a "TM" monogram is shown.
- **Resume:** the Download Resume button serves the PDF referenced by `src/assets/resume.pdf.asset.json`. Upload a new PDF in the Lovable chat to replace it.
- **Project repository links:** set `githubUrl` on a project in `src/lib/portfolio-data.ts`; the GitHub button appears automatically.

### Contact form

Messages are validated in the browser and on the server, stored in the `contact_submissions` table, and a notification email is sent to the project's owner. A hidden field and a minimum fill time filter out bots. Secrets (`LOVABLE_API_KEY`, backend service key) are provided by Lovable Cloud and are never in the repository.
