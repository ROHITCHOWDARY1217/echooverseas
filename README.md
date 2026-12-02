# Eccho Overseas — International Education Consultancy Platform

A responsive, multi-page React web application built for an overseas education consultancy to help students explore global study destinations, review admission and visa services, browse campus life, and book free counselling sessions.

> **Project Context:** Originally developed as a real-world client frontend engagement. After the client engagement concluded prior to an official commercial launch, I adapted and deployed the codebase on Vercel as a live portfolio project—migrating the lead-capture pipeline from a local n8n webhook to the cloud-hosted Web3Forms API so recruiters and users can test end-to-end form submissions directly in production.

**Live Demo:** [echo-overseas.vercel.app](https://echo-overseas.vercel.app/)  
**Repository:** [github.com/ROHITCHOWDARY1217/echooverseas](https://github.com/ROHITCHOWDARY1217/echooverseas)

---

## Key Features

- **Multi-Page Client-Side Routing:** Seamless navigation across Home, About Us, Services, Study Destinations, Country Detail views, Campus Gallery, and Contact pages powered by `react-router-dom` v7.
- **Global Study Destinations:** Dedicated views for popular study-abroad countries (**USA, UK, Canada, Australia, Ireland, and Germany**) with detailed destination breakdowns (`StudyIn` and `CountryDetail` pages).
- **Comprehensive Consultancy Services:** Structured service modules covering Test Prep (GRE, IELTS, TOEFL, PTE, Duolingo), University Selection, SOP/LOR Admission Guidance, Visa Assistance, Scholarship Guidance, and Post-Landing Support.
- **Live Counselling Lead Capture:** Integrated with the **Web3Forms REST API** using `FormData` and asynchronous `fetch`, complete with client-side validation, loading states, form reset on success, and error handling—requiring zero custom backend infrastructure.
- **Campus Life Gallery & Social Proof:** Interactive gallery showcasing campus life alongside key consultancy metrics (25,000+ students counselled, 15,000+ visas issued, 500+ partner universities, and 21+ branches).
- **SPA-Ready Vercel Deployment:** Configured with `vercel.json` to support clean client-side route refreshes in production.

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 19 (`react` ^19.2.5), React Router DOM (`react-router-dom` ^7.14.2) |
| **Build Tool & Compiler** | Vite 8 (`vite` ^8.0.11), Babel React Compiler (`babel-plugin-react-compiler`) |
| **Styling & Icons** | Modular Component & Page CSS, Lucide React (`lucide-react` ^1.14.0) |
| **Form & Lead API** | Web3Forms REST API (migrated from local n8n webhook automation) |
| **Code Quality & Hosting** | ESLint 10, Vercel |

---

## Project Structure

echooverseas/
├── public/                     # Static public assets
├── src/
│   ├── assets/                 # Visual media (hero.png, contact.jpg, Echoo-overseas-photos/)
│   ├── components/             # Reusable UI sections
│   │   ├── Footer/             # Site footer with quick links & study abroad navigation
│   │   ├── Header/             # Responsive navigation bar
│   │   └── Home/               # Home page modular sections
│   ├── pages/                  # Route-level page components & dedicated stylesheets
│   │   ├── About.jsx / .css
│   │   ├── Contact.jsx / .css
│   │   ├── CountryDetail.jsx / .css
│   │   ├── Gallery.jsx / .css
│   │   ├── Home.jsx
│   │   ├── ServicesPage.jsx / .css
│   │   └── StudyIn.jsx
│   ├── App.jsx                 # Route definitions & layout wrapper
│   ├── App.css                 # Application-level styles
│   ├── index.css               # Global CSS variables & resets
│   └── main.jsx                # React DOM entry point
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML entry template
├── package.json                # Dependencies & build scripts
├── vercel.json                 # Vercel SPA rewrite configuration
└── vite.config.js              # Vite bundler configuration



Local Setup & Installation
Clone the repository:

Bash
git clone [https://github.com/ROHITCHOWDARY1217/echooverseas.git](https://github.com/ROHITCHOWDARY1217/echooverseas.git)
cd echooverseas
Install dependencies:

Bash
npm install
Configure your Web3Forms Access Key:

Generate a free public access key at web3forms.com.

Ensure your key is configured in the counselling/contact form handler inside src/pages/Contact.jsx (or your active form component).

Start the local development server:

Bash
npm run dev
Open the local URL printed in your terminal (typically http://localhost:5173).

Available Scripts
npm run dev — Starts the Vite development server with Hot Module Replacement (HMR).

npm run build — Bundles the application for production into dist/.

npm run preview — Serves the production build locally for final verification.

npm run lint — Runs ESLint across the codebase to catch syntax and hook issues.

Author
Rohit Chowdary Yalavarthi

GitHub: @ROHITCHOWDARY1217

LinkedIn: Rohit Chowdary Yalavarthi

Email: yalavarthirohit2007@gmail.com
