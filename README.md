# AveFold — Responsive Profile Card

A responsive personal profile card built for the AveFold Software Engineer practical assignment.
Built with **React 19**, **Vite 8** and **Tailwind CSS 4**, split into small reusable components.
The visual style is warm monochrome (stone/white/black) with subtle golden-hour amber and orange accents.

## Requirements covered

| Requirement | Where it lives |
| --- | --- |
| Name, professional role, three technical skills | `src/data/profile.js` → `ProfileCard`, `SkillsList`, `SkillBadge` |
| Working light/dark mode toggle (remembers your choice) | `src/hooks/useTheme.js`, `ThemeToggle`, `index.html` (no theme flash) |
| Clean UI on desktop and mobile | Responsive Tailwind utilities in every component; verified at 375px |
| Additional functional feature #1 — copy email to clipboard with toast | `CopyEmailButton`, `Toast`, `useToast`, `utils/clipboard.js` |
| Additional functional feature #2 — download a `.vcf` contact card | `DownloadContactButton`, `utils/vcard.js` |
| Accessibility | Labelled buttons, `aria-pressed` toggle, `aria-live` toast, visible focus rings, reduced-motion support |

## Getting started

```bash
npm install
npm run dev      # open the URL printed by Vite (usually http://localhost:5173)
```

Other commands:

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

There is no backend and no environment variables — everything runs in the browser.

## Project structure

```
src/
├── App.jsx                 # page shell, background and theme wiring
├── components/
│   ├── Avatar.jsx
│   ├── ContactActions.jsx  # combines both contact actions + toast
│   ├── CopyEmailButton.jsx
│   ├── DownloadContactButton.jsx
│   ├── Icons.jsx           # shared inline SVG icons
│   ├── ProfileCard.jsx     # composes the whole card
│   ├── SkillBadge.jsx
│   ├── SkillsList.jsx
│   ├── ThemeToggle.jsx
│   └── Toast.jsx
├── data/profile.js         # all profile content in one place
├── hooks/
│   ├── useTheme.js
│   └── useToast.js
├── utils/
│   ├── clipboard.js        # modern API + file:// fallback
│   └── vcard.js            # builds and downloads the .vcf file
└── index.css               # Tailwind import + dark-mode variant
```

## Personalise it

Edit `src/data/profile.js` — name, initials, role, location, bio, email and the three skills.
Component code does not need to change.

## What was tested

Using Chrome through a headless browser session:

- Name, role and exactly three skills render on the page.
- Theme toggle switches the `dark` class, updates `aria-pressed`, persists across a reload,
  and applies the saved theme before React mounts (no flash).
- "Copy email" writes `singhanurag1309@gmail.com` to the clipboard and shows a toast
  (including the fallback path for non-secure contexts).
- The vCard button downloads a valid `BEGIN:VCARD` file.
- At 375×812 there is no horizontal overflow.
- No console errors or uncaught page errors.

## Git history

The work was committed in stages so each feature is reviewable on its own:

1. `chore:` scaffold Vite + React + Tailwind
2. `feat:` modular profile card (name, role, skills)
3. `feat:` persistent light/dark toggle
4. `feat:` copy-email action with toast
5. `feat:` vCard download and responsive/reduced-motion polish
6. `docs:` README and final accessibility details
7. `feat:` update profile with personal details
8. `style:` replace cool gradients with warm golden-hour palette

No remote is configured — add an `origin` and push when ready.
