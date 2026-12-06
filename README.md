# Nitish Kumar — Developer Portfolio

Personal portfolio for **Nitish Kumar**, a Computer Science student and developer. The site presents selected projects, technical skills, background, coding activity, and contact options in an interactive desktop-inspired interface.

**Live site:** [nitish-tech.onrender.com](https://nitish-tech.onrender.com/)

## About

I’m pursuing a B.E. in Computer Science at Chitkara University (2024–2028). I enjoy solving problems, building software, and exploring how emerging technologies can create useful experiences. I’m currently focused on strengthening my software engineering skills and building practical products.

## Portfolio features

- Responsive, interactive portfolio with Home, About, Projects, Skills, and Contact sections
- Project details with summaries, technologies, and available links
- Technical skills organized by category
- LeetCode activity heatmap loaded when opened
- Contact form backed by an Express API and Resend email delivery
- Resume download and links to GitHub, LinkedIn, and LeetCode

## Tech stack

- React 18
- Vite 6
- Express 5
- Lucide React icons

## Run locally

Install Node.js and npm, then from the repository root run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`). The development command starts the Vite frontend and the Express API together.

## Production build

```bash
npm run build
npm start
```

The Express server serves the production build at `http://localhost:3001` by default. Set the `PORT` environment variable if another port is needed.

## Deploy on Render

Create a Render **Web Service** connected to this repository and use:

- **Build command:** `npm install && npm run build`
- **Start command:** `npm start`

## Project structure

```text
src/
  components/  React interface components
  data/        Portfolio content and profile links
  styles.css   Application styles
server/        Express API and production static server
public/        Images, resume, and other static assets
scripts/       Development and production entry points
```

## Contact

- GitHub: [NitishKumar-0](https://github.com/NitishKumar-0)
- LinkedIn: [nitishkumar-tech](https://linkedin.com/in/nitishkumar-tech)
- LeetCode: [NITISHKUMAR10401](https://leetcode.com/u/NITISHKUMAR10401/)
