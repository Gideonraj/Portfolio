# Premium Full-Stack Software Developer Portfolio

An enterprise-grade, responsive, and production-quality personal portfolio platform built with **React 19 (Vite)**, **Tailwind CSS**, **Core PHP 8.x (PDO)**, and **MySQL (XAMPP)**. Designed with a custom **Mocha + Beige** editorial color palette, Playfair Display typography, card-based micro-interactions, complete REST API architecture, and a dedicated, secure content management administration portal.

---

## 1. Visual Identity & Design System

The platform reflects a high-end designer editorial visual identity with a refined **Dusty Blue + Ivory** palette:

- **Main Background (Ivory)**: `#F7F7F2`
- **Card Background (Crisp Ivory)**: `#FFFFFF`
- **Primary Dusty Blue**: `#4A6D8C`
- **Deep Slate Navy (Headings/Dark Text)**: `#1B2A38`
- **Ivory Neutral Border / Tint**: `#E3E6EB`
- **Soft Muted Slate Blue**: `#7D98AE`
- **Mineral Sage Accent**: `#689D91`
- **Secondary Slate Text**: `#586B7B`

### Typography
- **Headings & Display**: `Playfair Display` (Serif, elegant font weights, selective italic emphasis)
- **Body & Controls**: `DM Sans` (Clean, modern geometric sans-serif)

---

## 2. Architecture & Folder Structure

```
c:/xampp/htdocs/Portfolie/
├── backend/
│   ├── api/
│   │   ├── index.php             # Front controller & REST API router
│   │   ├── auth.php              # Auth endpoint proxy
│   │   ├── projects.php          # Projects endpoint proxy
│   │   ├── skills.php            # Skills endpoint proxy
│   │   ├── messages.php          # Contact messages proxy
│   │   ├── profile.php           # Profile endpoint proxy
│   │   └── .htaccess             # API rewrite rules
│   ├── config/
│   │   ├── config.php            # App constants, CORS, session & upload limits
│   │   └── database.php          # Singleton PDO connection with prepared statements
│   ├── controllers/
│   │   ├── AuthController.php    # Login, Me, Logout & Rate-limiting
│   │   ├── ProfileController.php # Public retrieval & Admin profile updates
│   │   ├── ProjectController.php # Project CRUD & filtering
│   │   ├── SkillController.php   # Skills categorized CRUD
│   │   ├── ExperienceController.php # Career timeline CRUD
│   │   ├── EducationController.php  # Academic background CRUD
│   │   ├── CertificationController.php # Industry certifications CRUD
│   │   ├── MessageController.php # Contact form submission & status updates
│   │   ├── DashboardController.php # Aggregated system telemetry & counts
│   │   └── UploadController.php  # Secure image & PDF uploads
│   ├── helpers/
│   │   ├── response.php          # Standardized JSON response & CORS handler
│   │   └── validation.php        # Input sanitizer, validator, slugifier & CSRF
│   ├── middleware/
│   │   └── auth.php              # Session-based authentication guard
│   ├── scripts/
│   │   └── create_admin.php      # CLI-only administrator account creation
│   ├── uploads/
│   │   ├── projects/             # Stored project thumbnails
│   │   └── profile/              # Stored avatars & resume PDFs
│   └── .htaccess                 # Apache rewrite engine configuration
│
├── frontend/
│   ├── public/
│   │   ├── robots.txt            # Search engine crawling rules
│   │   └── sitemap.xml           # Semantic XML sitemap
│   ├── src/
│   │   ├── assets/               # Static assets & logos
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Sticky navigation with mobile drawer
│   │   │   ├── Footer.jsx        # Footer with back-to-top & social links
│   │   │   ├── Button.jsx        # Polymorphic styled buttons
│   │   │   ├── ProjectCard.jsx   # Card with tech stack tags & action links
│   │   │   ├── SkillCard.jsx     # Card with dynamic Lucide icons & proficiency
│   │   │   ├── SectionHeading.jsx # Editorial headings
│   │   │   ├── Loader.jsx        # Minimalist theme spinner
│   │   │   ├── ProtectedRoute.jsx # Route authentication guard
│   │   │   ├── AdminLayout.jsx   # Admin portal layout with responsive sidebar
│   │   │   └── SocialIcons.jsx   # SVG vector social icons
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # React authentication & session context
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Complete editorial single-page portfolio
│   │   │   ├── About.jsx         # Standalone developer journey page
│   │   │   ├── Projects.jsx      # Standalone projects catalog with modal
│   │   │   ├── Contact.jsx       # Direct contact submission view
│   │   │   ├── AdminLogin.jsx    # Secure admin portal login
│   │   │   ├── AdminDashboard.jsx # System overview metrics & recent messages
│   │   │   ├── ManageProjects.jsx # Full project CRUD & image upload
│   │   │   ├── ManageSkills.jsx   # Skill management & proficiency sliders
│   │   │   ├── ManageExperience.jsx # Work history & timeline management
│   │   │   ├── ManageEducation.jsx  # Academic credentials management
│   │   │   ├── ManageCertifications.jsx # Credentials & verification links
│   │   │   ├── ManageMessages.jsx # Message review, unread toggles & reply
│   │   │   └── ManageProfile.jsx  # Bio, social handles, avatar & resume upload
│   │   ├── services/
│   │   │   └── api.js            # Universal Fetch client with CSRF & cookies
│   │   ├── App.jsx               # Route mapping & layout wrapper
│   │   ├── main.jsx              # Application bootstrap
│   │   └── styles.css            # Tailwind directives & custom CSS
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── database/
│   └── portfolio.sql             # MySQL schema & realistic seed data
├── index.php                     # Root gateway serving production React build
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## 3. Local Installation & XAMPP Setup Guide

### Prerequisites
- **XAMPP** (with Apache 2.4 and MySQL / MariaDB 10.4+)
- **PHP 8.1+** (PDO, cURL, Fileinfo, OpenSSL extensions enabled)
- **Node.js 18+** and **npm**

### Step 1: Clone or Copy to XAMPP htdocs
Place the project directly inside your XAMPP web root directory:
```
c:\xampp\htdocs\Portfolie
```

### Step 2: Start Apache and MySQL in XAMPP
Open the **XAMPP Control Panel** and click **Start** next to:
- **Apache** (Default port: `80`)
- **MySQL** (Default port: `3306`)

### Step 3: Import the MySQL Database
1. Open **phpMyAdmin** in your browser at `http://localhost/phpmyadmin`
2. Create a database named `portfolio` (Collation: `utf8mb4_unicode_ci`)
3. Click the **Import** tab and choose `c:/xampp/htdocs/Portfolie/database/portfolio.sql`
4. Or import via command line:
```bash
mysql -u root < c:/xampp/htdocs/Portfolie/database/portfolio.sql
```

### Step 4: Environment Configuration (.env)
The application automatically reads its database and environment variables from `.env` (located at `backend/.env` or the project root):
```env
APP_ENV=development
APP_DEBUG=true

DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=portfolio
DB_USER=root
DB_PASS=
DB_CHARSET=utf8mb4

UPLOAD_BASE_URL=/Portfolie/backend/uploads
```
Sample templates are provided at `.env.example` and `backend/.env.example`.

### Step 5: Create Your Administrator Account
Admins are created exclusively via the secure CLI tool to prevent unauthorized public account registration:
```bash
php backend/scripts/create_admin.php
```
Follow the interactive prompts or pass arguments directly:
```bash
php backend/scripts/create_admin.php "Your Name" "admin@portfolio.local" "YourPassword123"
```

### Step 6: Install Frontend Dependencies & Run Vite
```bash
cd frontend
npm install
npm run dev
```
The Vite development server will start at:
```
http://localhost:5173
```
*Note: Vite is configured to proxy all `/api` requests to `http://localhost/Portfolie/backend/api` and handle session cookies seamlessly.*

### Step 7: Build for Production Deployment
To compile the single-page application into standalone static assets:
```bash
cd frontend
npm run build
```
Once built, you can directly access the portfolio through Apache without running Node:
```
http://localhost/Portfolie/
```

---

## 4. REST API Documentation

All REST API endpoints produce consistent JSON payloads:
```json
{
  "success": true,
  "status": 200,
  "message": "Description of action",
  "data": { ... }
}
```

### Public Endpoints
| Method | Route | Description |
|---|---|---|
| `GET` | `/api/profile` | Returns developer identity, bio, social URLs, and availability |
| `GET` | `/api/projects` | Returns list of projects (supports `?category=Full+Stack&featured=1`) |
| `GET` | `/api/projects/{id}` | Returns single project details by ID or URL slug |
| `GET` | `/api/skills` | Returns technical skills grouped by category |
| `GET` | `/api/experience` | Returns career history & timelines |
| `GET` | `/api/education` | Returns academic degrees & institutions |
| `GET` | `/api/certifications` | Returns certifications & credential URLs |
| `POST` | `/api/messages` | Submits public contact message (`name`, `email`, `subject`, `message`) |

### Authentication Endpoints
| Method | Route | Description |
|---|---|---|
| `POST` | `/api/auth/login` | Authenticates administrator (`email`, `password`) & regenerates session |
| `GET` | `/api/auth/me` | Validates active session and provides CSRF token |
| `POST` | `/api/auth/logout` | Terminates session and destroys authentication cookies |

### Protected Admin Endpoints (Session Required)
| Method | Route | Description |
|---|---|---|
| `GET` | `/api/admin/dashboard` | Aggregated counters, recent projects, and recent messages |
| `PUT` | `/api/admin/profile` | Updates biography, role, tagline, and contact links |
| `POST` | `/api/admin/upload` | Multipart file upload for thumbnails (`type=project`), avatars (`type=profile`), or PDFs (`type=resume`) |
| `POST` | `/api/admin/projects` | Creates a new showcase project |
| `PUT` | `/api/admin/projects/{id}` | Updates existing project |
| `DELETE` | `/api/admin/projects/{id}` | Deletes a project from the catalog |
| `POST` | `/api/admin/skills` | Adds a new technical skill |
| `PUT` | `/api/admin/skills/{id}` | Updates skill name, icon, or proficiency |
| `DELETE` | `/api/admin/skills/{id}` | Deletes skill |
| `POST` | `/api/admin/experience` | Adds career entry |
| `PUT` | `/api/admin/experience/{id}` | Modifies career entry |
| `DELETE` | `/api/admin/experience/{id}` | Removes career entry |
| `POST` | `/api/admin/education` | Adds academic entry |
| `PUT` | `/api/admin/education/{id}` | Modifies academic entry |
| `DELETE` | `/api/admin/education/{id}` | Removes academic entry |
| `POST` | `/api/admin/certifications` | Adds certification |
| `PUT` | `/api/admin/certifications/{id}` | Updates certification |
| `DELETE` | `/api/admin/certifications/{id}` | Removes certification |
| `GET` | `/api/admin/messages` | Lists inquiries (optional `?status=unread`) |
| `PUT` | `/api/admin/messages/{id}` | Marks message as `read` or `unread` |
| `DELETE` | `/api/admin/messages/{id}` | Deletes message |

---

## 5. Security Hardening Measures Implemented

1. **Prepared Statements**: All database operations use PDO prepared statements with bound parameters to eliminate SQL injection risks.
2. **Session Security & Fixation Protection**: Sessions invoke `session_regenerate_id(true)` upon login. Cookies are set with `HttpOnly`, `SameSite=Lax`, and standard path restrictions.
3. **Brute Force Rate Limiting**: The login endpoint automatically restricts authentication attempts after 5 consecutive failed tries within 15 minutes.
4. **CSRF Protection**: Tokens are cryptographically generated with `random_bytes(32)` and validated on state-changing requests.
5. **Strict File Upload Validation**: Uploads are verified using PHP `finfo` MIME detection (`image/jpeg`, `image/png`, `image/webp`, `application/pdf`). File extensions and randomized names (`bin2hex(random_bytes(12))`) prevent directory traversal and executable script injection.
6. **No Leaked Stack Traces**: Production error responses return sanitized error envelopes without exposing database credentials or server paths.
7. **No Default Accounts**: No default credentials exist in code or SQL dumps; administrators must be initialized via CLI.

---

## 6. Verification & Testing Checklist

- [x] MySQL database created and imported with 8 relational tables and seed data
- [x] PHP backend PDO connection tested and operational
- [x] All 8 public REST API endpoints tested and returning JSON
- [x] Contact message submission tested and stored in MySQL `messages` table
- [x] CLI admin creation tool tested and verified
- [x] Admin authentication tested with session cookies and rate limiting
- [x] File upload endpoint verified with JPEG image storage
- [x] React frontend fully compiled with Vite (Zero build errors)
- [x] Mocha & Beige color palette implemented consistently
- [x] Playfair Display & DM Sans fonts integrated
- [x] Responsive layout tested for Desktop, Tablet, and Mobile
- [x] Admin dashboard, CRUD panels, and ProtectedRoute operational
