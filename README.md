<!-- Presentation document: describes what the app is meant to become and is updated as the project advances. -->

<p align="center">
  <img src="readme-assets/en/banner.svg" width="100%" alt="Ahorrita, a personal finance app: save a little, grow a lot" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/EN-ENGLISH-A7F3D0?style=for-the-badge&labelColor=064E3B" alt="English (you are here)" />
  <a href="README.es.md"><img src="https://img.shields.io/badge/ES-ESPA%C3%91OL-064E3B?style=for-the-badge&labelColor=064E3B" alt="Leer en español" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/STATUS-IN_DEVELOPMENT-f59e42?style=for-the-badge&labelColor=064E3B" alt="Status: in development" />
  <img src="https://img.shields.io/badge/PWA-INSTALLABLE-A7F3D0?style=for-the-badge&labelColor=064E3B&logo=pwa&logoColor=A7F3D0" alt="Installable progressive web app" />
  <img src="https://img.shields.io/badge/MODE-OFFLINE-A7F3D0?style=for-the-badge&labelColor=064E3B" alt="Works offline" />
  <img src="https://img.shields.io/badge/WCAG-2.2_AA-A7F3D0?style=for-the-badge&labelColor=064E3B" alt="WCAG 2.2 AA accessibility" />
</p>

<br/>

<!-- ─────────────────────────── WHAT IT IS ─────────────────────────── -->
<img src="readme-assets/en/titulo-que-es.svg" width="100%" alt="What it is" />

<img src="readme-assets/en/vista-previa.svg" align="left" width="230" alt="Illustration of the app's home screen" />

**Ahorrita** (Spanish for "a little saving, right now") is a personal finance app that makes tracking money feel light. You log what you earn and what you spend, and it keeps your balance, savings goals and debts up to date, with no math by hand.

It is a progressive web app (PWA): it installs from the browser to the phone's home screen, is designed to be used with one hand, and keeps working without a connection.

It is built for anyone who wants to know where their money goes: what they spend, when they spend it, the small daily purchases that quietly add up, and how close they are to their goals. Each person will have a private account of their own and will shape their income and expense sections to match how they actually live.

<br clear="left"/>

<p align="center">
  <img src="readme-assets/en/panorama.svg" width="100%" alt="Status: in development. Built for one-handed use. Mission: know your money." />
</p>

<br/>

<!-- ─────────────────────────── WHAT IT DOES ─────────────────────────── -->
<img src="readme-assets/en/titulo-que-hace.svg" width="100%" alt="What it does" />

<p align="center">
  <img src="readme-assets/en/pantalla-inicio.svg" width="49%" alt="Home: balance, monthly income and expenses, savings goals and biweekly plan" />
  <img src="readme-assets/en/pantalla-registrar.svg" width="49%" alt="Log: an income or expense in a few taps" />
</p>
<p align="center">
  <img src="readme-assets/en/pantalla-movimientos.svg" width="49%" alt="Movements: history filtered by month and year, with editing and export" />
  <img src="readme-assets/en/pantalla-ajustes.svg" width="49%" alt="Settings: fixed costs, categories, balance, savings goal and debts" />
</p>

<details>
<summary><b>What is inside each screen</b></summary>

<br/>

**Home** · `Balance` · `Savings goal` · `Biweekly plan` · `Chart`
- Four cards with the account balance, this month's income, this month's expenses and pending debts.
- Savings goal progress with a progress bar and percentage.
- A biweekly plan that compares saving 50 % against 60 % and estimates how many pay periods it takes to reach the goal.
- An income versus expenses chart for the latest months; with no data yet, it invites you to log the first movement.

**Log** · `Income / Expense` · `Categories` · `Validation`
- A short flow: movement type, category, item, date and amount. The save button stays in view above the bottom bar while you fill the form.
- The items you use most appear first, and fixed costs fill in their own price.
- Savings expenses add to the goal, and debt payments are subtracted from the chosen debt.
- Errors appear when you leave a field or save, never while you are typing.

**Movements** · `Filters` · `Editing` · `CSV`
- History filtered by month and year; the filters survive a page reload.
- Editing or deleting a movement reverts its earlier effects and recalculates balance, savings and debts. Deleting asks for confirmation.
- Export to CSV.

**Settings** · `Fixed costs` · `Categories` · `Debts`
- Prices of fixed costs, which can be switched on or paused.
- An editable catalog of items, with an undo option when one is removed.
- Balance, biweekly income, savings goal and debts.
- A visible notice whenever the app is working in local mode.

</details>

<br/>

<!-- ─────────────────────────── TOOLS ─────────────────────────── -->
<img src="readme-assets/en/titulo-herramientas.svg" width="100%" alt="Tools" />

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,html,css,js,nodejs,supabase,postgres,vercel,git,vscode&perline=6&theme=dark" alt="React, Vite, Tailwind CSS, HTML, CSS, JavaScript, Node.js, Supabase, PostgreSQL, Vercel, Git and VS Code" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Material_Design_3-064E3B?style=for-the-badge&logo=materialdesign&logoColor=A7F3D0" alt="Material Design 3" />
  <img src="https://img.shields.io/badge/PWA-064E3B?style=for-the-badge&logo=pwa&logoColor=A7F3D0" alt="PWA" />
  <img src="https://img.shields.io/badge/WCAG_2.2_AA-064E3B?style=for-the-badge&logoColor=A7F3D0" alt="WCAG 2.2 AA accessibility" />
  <img src="https://img.shields.io/badge/Lighthouse-064E3B?style=for-the-badge&logo=lighthouse&logoColor=A7F3D0" alt="Lighthouse" />
  <img src="https://img.shields.io/badge/Chrome_DevTools-064E3B?style=for-the-badge&logo=googlechrome&logoColor=A7F3D0" alt="Chrome DevTools" />
  <img src="https://img.shields.io/badge/Claude_Code-064E3B?style=for-the-badge&logo=claude&logoColor=A7F3D0" alt="Claude Code" />
</p>

<details>
<summary><b>What each tool is used for</b></summary>

<br/>

- **React 19** · component-based interface and application state.
- **Vite 8** · development server and build.
- **Tailwind CSS 4** · styling with the project's own design tokens: colors, radii, shadows and animations.
- **JavaScript, HTML and CSS** · the foundation of the app.
- **Node.js** · runtime for the development tools.
- **Supabase (PostgreSQL)** · database, sign-in and sync between devices. Prepared in the code, not connected yet.
- **Vercel** · hosting for the web app. Not set up yet.
- **PWA (manifest and service worker)** · home-screen install and offline use.
- **Material Design 3** · design guide: components, states and 48 px touch targets.
- **WCAG 2.2 AA** · accessibility criteria: contrast, visible focus, labels and screen readers.
- **Lighthouse, Playwright and Chrome DevTools** · accessibility and performance audits, and browser tests of the main flows.
- **Git and VS Code** · version control and editor.
- **Claude Code** · development assistant.

</details>

<br/>

<!-- ─────────────────────────── ROADMAP ─────────────────────────── -->
<img src="readme-assets/en/titulo-hoja-de-ruta.svg" width="100%" alt="Roadmap" />

- [x] The four core screens working with sample data stored on the device (local mode)
- [x] Installable as a PWA, with offline support
- [x] Accessibility audited with Lighthouse: score 100 on the four screens
- [x] Available in English and Spanish, switchable from Settings
- [ ] Individual accounts with sign-in
- [ ] Cloud database with per-user privacy rules (Supabase)
- [ ] Categories each person can set up for their own income and expenses
- [ ] Small-spend insights: the little daily purchases that add up
- [ ] More charts: by category and by period
- [ ] Currency chosen by each user
- [ ] Public web release
- [ ] Tested on real phones
- [ ] App Store and Google Play, later on

> This document presents the general idea of the project and will be updated as development moves forward.

<br/>

<p align="center">
  <img src="readme-assets/en/pie.svg" width="100%" alt="Work in progress" />
</p>
