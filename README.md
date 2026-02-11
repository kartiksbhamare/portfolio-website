# Portfolio Website

A personal portfolio built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. Single-page site with sections for hero, about, experience, projects, skills, achievements, and contact.

## Tech Stack

- **Next.js 14** – React framework with App Router
- **React 18** – UI
- **TypeScript** – Typing
- **Tailwind CSS** – Styling

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Install

```bash
npm install
```

### Development

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── SectionTitle.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Experience.tsx
│       ├── Projects.tsx
│       ├── Skills.tsx
│       ├── Achievements.tsx
│       └── Contact.tsx
└── lib/
    └── data.ts          # Content: about, experience, projects, skills, contact
```

## Customization

Edit **`lib/data.ts`** to update:

- About tagline and bio  
- Experience and projects  
- Skills and achievements  
- Contact (email, phone, LinkedIn, GitHub, LeetCode)

## License

Private / personal use.
