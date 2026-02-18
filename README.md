# 🚀 Scrollytelling Portfolio - Siddharth Krishna Gupta Kori

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8) ![Framer Motion](https://img.shields.io/badge/Framer-Motion-purple)

A high-performance, immersive portfolio website built with **Next.js 14**, **Framer Motion**, and **Canvas-based** sequence rendering. Designed to showcase my work as an AI/ML Engineer through a unique "scrollytelling" experience.

## ✨ Features

- **🖼️ Cinematic Scroll Animation**: 500vh scroll container scrubbing through a high-res image sequence using HTML5 Canvas for maximum performance.
- **⚡ Super Fast**: Optimized image preloading logic ensures smooth playback with `requestAnimationFrame`.
- **🧩 Component-Based Architecture**: Modular design with separate concerns for Overlay, Canvas, and Content.
- **🎨 Glass-morphism UI**: Modern aesthetic using Tailwind CSS `backdrop-blur` and gradients.
- **📱 Responsive**: Fully adaptive layout that works seamlessly on desktop and mobile.
- **🔍 SEO Optimized**: configured metadata, Open Graph tags, and semantic HTML.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Rendering**: HTML5 Canvas API
- **Language**: TypeScript

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Siddharth1202Kori/portfolio.git
    cd portfolio
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open [http://localhost:3000](http://localhost:3000)** to view the site.

## 📦 Production Build

To create an optimized production build:

```bash
npm run build
npm start
```

## 📂 Project Structure

```
portfolio/
├── public/
│   └── sequence/       # Image sequence assets (frame_000.png...)
├── src/
│   ├── app/            # App Router pages and layout
│   ├── components/     # Reusable components (ScrollyCanvas, Overlay)
│   └── styles/         # Global styles
├── .gitignore          # Production-ready gitignore
├── next.config.ts      # Next.js configuration
└── tailwind.config.ts  # Tailwind configuration
```

## 🚢 Deployment

This project is optimized for deployment on [Vercel](https://vercel.com).

1.  Push code to GitHub.
2.  Import project into Vercel.
3.  Vercel will automatically detect Next.js and deploy.

## 👤 Author

**Siddharth Krishna Gupta Kori**
- **Role**: AI/ML Engineer
- **Focus**: Machine Learning, RAG Applications, DSA
- [LinkedIn](https://www.linkedin.com/in/siddharth-k-g-kori-65133a175/) | [GitHub](https://github.com/Siddharth1202Kori)

---

Built with ❤️ using Next.js.
