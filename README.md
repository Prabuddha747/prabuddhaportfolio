# Prabuddha Verma — Portfolio

A Snapline-inspired, responsive React portfolio built with Vite, Framer Motion and Lucide icons.

## Requirements

- Node.js 20 LTS or newer
- npm (included with Node.js)

This is a **React/Node.js project**, so it does not use or require a Python `venv`. Its project environment is managed by Node.js and npm. The setup scripts create the frontend `.env` file, install dependencies, and start the development server for you.

## One-command setup (macOS / Linux)

From the extracted project folder, run:

```bash
./setup.sh
```

If macOS says permission is denied, run:

```bash
chmod +x setup.sh
./setup.sh
```

## One-command setup (Windows PowerShell)

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\setup.ps1
```

The setup script:

1. Checks that Node.js 20 or newer and npm are installed.
2. Creates `.env` from `.env.example` if `.env` does not already exist.
3. Installs dependencies (`npm ci` when a lockfile exists, otherwise `npm install`).
4. Starts the Vite development server.

The development server normally opens at http://localhost:5173. Stop it with `Ctrl+C`.

## Manual setup

```bash
cp .env.example .env
npm install
npm run dev
```

Edit `.env` to update the public site name, URL and contact email. Only variables prefixed with `VITE_` are exposed to frontend code. **Never store API keys, passwords or other secrets in a Vite `.env` file**, because frontend variables are bundled into browser-accessible code.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Before publishing — personalize these items

1. Replace the CSS-built portrait in `src/App.jsx` (`HeroPortrait`) with your own portrait. Keep the frame dimensions around 460 × 575 for the intended composition.
2. Replace `hello@prabuddha.dev` with your real public email in `src/App.jsx`.
3. Replace the generic LinkedIn and GitHub URLs in the footer with your profiles.
4. Add verified project demo, repository and case-study links. Project cards currently lead to the contact section intentionally rather than inventing URLs.
5. Review project claims and metrics. The Agri-Pulse metric is included as a previously reported project outcome; keep it only if you are comfortable publicly substantiating it.
6. Add patent application numbers, publication links and any public evidence you want to show in the Recognition section.
7. Confirm the current employment dates and public wording for the internship entry before launch.

## VPS deployment (static hosting)

Build locally or on the VPS with `npm run build`, then upload the contents of `dist/` to your subdomain's document root. Configure the web server to serve `index.html` for the root path. For Nginx, a basic server block is:

```nginx
server {
    listen 80;
    server_name portfolio.example.com;
    root /var/www/portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Then configure HTTPS with your VPS's certificate tooling. Replace `portfolio.example.com` and `/var/www/portfolio` with your actual domain and path.

## Stack

- React 18 + Vite
- Framer Motion for scroll reveals and animated transitions
- Lucide React for icons
- Custom CSS for responsive layout and the interactive draggable portrait frame
