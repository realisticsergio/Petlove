# 🐾 Petlove

**Petlove** is a responsive web application for pet owners and people who want to find, adopt, sell, or help animals. The application provides pet-related news, partner organizations, searchable and filterable pet notices, user authentication, personal profiles, favorite and viewed notices tracking, and management of the user's own pets.

🌐 **Live Demo:** [petlove-lyart.vercel.app](https://petlove-lyart.vercel.app)  
📦 **Repository:** [github.com/realisticsergio/Petlove](https://github.com/realisticsergio/Petlove)

---

## ✨ Features

- **Authentication & Authorization:**
  - User registration and login with form validation
  - Automatic session restoration after page reload
  - Route protection (Public, Guest-only, and Private routes)
- **Navigation & UI:**
  - Responsive header and adaptive mobile burger menu
  - Toast notifications for successful and failed operations
  - Accessible modal windows and keyboard-friendly navigation
- **News & Friends:**
  - Pet-related news feed with keyword search and server-side pagination
  - Partner organizations directory with working contact links (`tel:`, `mailto:`, website) and working hours
- **Notices Catalog (`/notices`):**
  - Search by keyword and location
  - Filtering by category, gender, and species
  - Sorting by popularity and price
  - Server-side pagination
  - Detailed notice modal with popularity rating and owner contact actions
  - Adding/removing favorite notices with first-favorite congratulation modal
- **Personal Cabinet (`/profile` & `/add-pet`):**
  - User profile editing (name, email, phone, avatar)
  - Adding and deleting user's own pets with validation
  - Tabs for **My favorite pets** and **Viewed** notices

---

## 🛠 Tech Stack

- **Framework & Core:** Next.js 16 (App Router), React 19, TypeScript
- **State Management:** Redux Toolkit, React Redux
- **HTTP Client:** Axios
- **Forms & Validation:** React Hook Form, Yup
- **UI & Styling:** CSS Modules, React Select, React Hot Toast, SVG Sprite (Lucide icons)
- **Code Quality:** ESLint, Prettier

---

## 📱 Responsive Breakpoints

- **Mobile:** from `320px`
- **Adaptive Mobile:** from `375px`
- **Tablet:** from `768px`
- **Desktop:** from `1280px`

---

## 🗺 Application Routes

| Route | Access | Description |
| :--- | :--- | :--- |
| `/home` | Public | Landing page with hero banner |
| `/news` | Public | Pet-related news with search and pagination |
| `/notices` | Public | Pet notices catalog with filters and sorting |
| `/friends` | Public | Partner organizations and shelters |
| `/register` | Guest only | New user registration |
| `/login` | Guest only | User login |
| `/profile` | Private | User profile, pets list, favorites, and viewed history |
| `/add-pet` | Private | Form to add a new pet to user's profile |

---

## 🔗 Design & Backend API

- **Design:** [Figma Design Mockup](https://www.figma.com/design/2INyndMIh0OdzkDzDqfs/Petl%F0%9F%92%9Bve--Copy-?node-id=0-1&p=f&t=emYgbgARKm0g07h7-0)
- **API Documentation:** [Petlove Swagger Docs](https://petlove.b.goit.study/api-docs)
- **Base API URL:** `https://petlove.b.goit.study/api`

---
📜 Available Scripts
npm run dev — starts the local development server

npm run build — creates an optimized production build

npm run start — runs the built production application

npm run lint — checks the codebase with ESLint

npm run typecheck — runs TypeScript type checking

👨‍💻 Author
Shambir Serhiy (realistic.sergio@gmail.com) — Full-Stack Developer
