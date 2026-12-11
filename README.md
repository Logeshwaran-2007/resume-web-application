# CSBS Engineering Personal Portfolio & Resume Website

A modern, responsive single-page developer portfolio built with **React.js**, **Vite**, **Tailwind CSS v4**, and **Lucide Icons**.

## Easy Customization

All personal information, social links, education details, skills, projects, and achievements are centralized in:

- `src/data/portfolioData.js`

### Updating Your Resume PDF
Replace `public/resume.pdf` with your own PDF resume, **or** update `src/data/portfolioData.js` and regenerate the built-in PDF resume automatically with:

```bash
npm run generate:resume
```

### Updating Images
Replace the SVG placeholders in `public/images/` or point `avatar` / `image` paths in `src/data/portfolioData.js` to your own `.png` or `.jpg` assets.

## Development & Build

```bash
npm install
npm run dev
npm run build
```
