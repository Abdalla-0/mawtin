<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<a id="readme-top"></a>

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/Abdalla-0/mawtin">
    <img src="public/logo.svg" alt="Mawtin logo">
  </a>

  <h3 align="center">Mawtin: Property Development</h3>

  <p align="center">
    A modern real estate portfolio and project showcase platform built with Next.js and Prisma, featuring bilingual Arabic/English support with RTL, interactive property galleries, advanced project filtering, and a custom admin dashboard.
    <br />
    <a href="https://portfolio-zeta-one-68.vercel.app/en/project/cmvz24ppl0000id042aifbmnd">View Demo</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#technical-decisions">Technical Decisions</a></li>
    <li><a href="#lessons-learned">Lessons Learned</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

Mawtin is a real estate development portfolio and project showcase platform designed to present residential and commercial properties with visual clarity and structured property details. Built with Next.js, TypeScript, and Prisma, the platform allows prospective buyers and investors to explore featured developments, filter projects by category, listing type (sale or rent), and specifications, and view interactive multi-image galleries.

The application provides full bilingual support (Arabic and English) with authentic RTL/LTR layout handling, light and dark theme modes, a client inquiry system, and a comprehensive admin dashboard with demo preview access for managing projects, categories, inquiries, and site settings.

What it includes:

- **Project Showcase:** Browse residential and commercial developments across categories with detailed property pages, specifications (area, bedrooms, bathrooms), and location details.
- **Interactive Property Galleries:** Explore multi-image property galleries directly from project cards and detail pages.
- **Advanced Search & Filtering:** Filter developments by category, listing type (Sale/Rent), and search queries with URL-synced state.
- **Multilingual & RTL Support:** Full Arabic and English localization powered by `next-intl` with seamless RTL/LTR switching.
- **Light & Dark Themes:** Clean, responsive interface supporting both light and dark modes.
- **Client Inquiries & Contact:** Built-in contact forms connected to an admin inbox for tracking and managing client messages.
- **Admin Dashboard:** Manage projects, categories, client messages, users, and general/homepage settings, including a restricted Demo Preview Mode.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

**Frameworks & Core Stack**

- [![Next][Next.js]][Next-url]
- [![React][React.js]][React-url]
- [![TypeScript][TypeScript]][TypeScript-url]
- [![Prisma][Prisma]][Prisma-url]
- [![PostgreSQL][PostgreSQL]][PostgreSQL-url]
- [![Tailwind][Tailwind CSS]][Tailwind-url]

| Category                  | Technologies                                                                                                                                                                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| UI & Styling              | [Tailwind CSS](https://tailwindcss.com/) · [shadcn/ui](https://ui.shadcn.com/) · [Radix UI](https://www.radix-ui.com/) · [Lucide](https://lucide.dev/)                                                                                             |
| Forms & Validation        | [React Hook Form](https://react-hook-form.com/) · [Zod](https://zod.dev/)                                                                                                                                                                          |
| Database & Authentication | [Prisma](https://www.prisma.io/) · [PostgreSQL](https://www.postgresql.org/) · [Auth.js](https://authjs.dev/)                                                                                                                                      |
| Animation & UI Feedback   | [Framer Motion](https://motion.dev/) · [Sonner](https://sonner.emilkowal.ski/)                                                                                                                                                                     |
| Media & Email             | [Cloudinary](https://cloudinary.com/) · [Resend](https://resend.com/)                                                                                                                                                                              |
| Internationalization      | [next-intl](https://next-intl.dev/)                                                                                                                                                                                                                |
| Additional Utilities      | [TanStack Table](https://tanstack.com/table) · [Swiper](https://swiperjs.com/) · [next-themes](https://github.com/pacocoursey/next-themes) · [use-debounce](https://github.com/xnimorz/use-debounce) · [slugify](https://github.com/simov/slugify) |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

Follow these steps to run a local copy of the project.

### Prerequisites

- Node.js (LTS)
- npm
  ```sh
  npm install npm@latest -g
  ```
- A PostgreSQL database (local or hosted)

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/Abdalla-0/nexa-cart.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```
3. Create your environment file from the template and fill in your own values

   ```sh
   cp .env.example .env
   ```

   Variables the project uses:

   ```env
   # Database
   DATABASE_URL=

   # App
   NEXT_PUBLIC_BASE_URL=

   # Auth.js
   AUTH_SECRET=
   NEXTAUTH_URL=

   # Google OAuth
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=

   # Cloudinary
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=

   # Resend
   RESEND_API_KEY=

   ```

   Generate `AUTH_SECRET` with `npx auth secret`.

4. Set up the database
   ```sh
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```
5. Start the dev server
   ```sh
   npm run dev
   ```
6. Open `http://localhost:3000`

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- TECHNICAL DECISIONS -->

## Technical Decisions

- **Demo Preview (Admin Dashboard):** Built an interactive Demo Preview Mode for the admin dashboard so visitors, clients, and recruiters can explore the full management workflow effortlessly with zero setup or account friction—while keeping live data protected from unintended changes.

- **AI-Accelerated Development Workflow:** Integrated AI-assisted engineering throughout planning, refactoring, and edge-case debugging to dramatically compress delivery time without compromising code structure, type safety, or architectural consistency.

- **Dynamic Content & Site Control:** Empowered administrators to manage homepage sections, branding assets, active currency, and maintenance mode directly from the dashboard, eliminating the need for code changes during routine updates.

- **Conversion-Focused Inquiry Flow:** Connected public contact touchpoints directly to a centralized admin inbox with unread indicators and status tracking, turning visitor interest into actionable leads.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LESSONS LEARNED -->

## Lessons Learned

- **Designing Safe Demo Environments:** Understood how to architect role-aware demo modes that let visitors explore an entire admin workflow freely without compromising production data integrity.

- **Strategic AI-Assisted Engineering:** Gained hands-on experience leveraging AI as a productivity multiplier for scaffolding, debugging, and refactoring while maintaining full ownership over architecture and code quality.

- **Structured Implementation Planning:** Learned how breaking down a project into clear, sequential milestones—from database modeling to UI polish and deployment—prevents scope creep and keeps delivery predictable.

- **Adapting & Evolving Existing Architectures:** Strengthened the ability to repurpose and streamline an existing full-stack foundation to fit a completely new business domain—removing unnecessary complexity while preserving clean, reusable patterns.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

Abdullah Atef

- Portfolio: [https://portfolio-zeta-one-68.vercel.app/en](https://portfolio-zeta-one-68.vercel.app/en)
- LinkedIn: [https://www.linkedin.com/in/abdalla-atef/](https://www.linkedin.com/in/abdalla-atef/)
- GitHub: [https://github.com/Abdalla-0](https://github.com/Abdalla-0)
- Email: abdalla.ateff0@gmail.com

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/in/abdalla-atef/
[Next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[TypeScript]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Prisma]: https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white
[Prisma-url]: https://www.prisma.io/
[PostgreSQL]: https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white
[PostgreSQL-url]: https://www.postgresql.org/
[Stripe]: https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white
[Stripe-url]: https://stripe.com/
[Tailwind CSS]: https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
