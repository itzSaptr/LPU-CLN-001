# LPU EcoClean — Campus Cleanliness Feedback Portal

A responsive, web-based campus cleanliness feedback and facility maintenance portal developed for **Lovely Professional University (LPU)**. The system provides a structured pipeline for students to report sanitation issues across campus blocks and allows facility management supervisors to triage, assign crew, and monitor resolution performance in real time.

---

## Academic Context

* **Course Code:** CSE326
* **Team Designation:** G12-EcoClean
* **Assessment:** CA1 Project-Based Assessment
* **Institution:** Lovely Professional University

### Project Team Members

| Name | Registration No. | Roll No. | Group |
| :--- | :--- | :--- | :--- |
| **Saiyam Doegar** | `12611394` | `RK4P26SZB38` | G12 |
| **Gullapudi Aravind** | `12611115` | `RK4P26SZB36` | G12 |
| **Abinshan V P** | `12610943` | `RK4P26SZB39` | G12 |

---

## Key Modules & Features

### 1. Student Portal (`index.html`)
* **Structured Incident Reporting:**
  * Categorization: Restrooms, Classrooms/Labs, Waste Bin Overflow, Food Courts, Hostel Corridors, Water Coolers, Lawns, Parking.
  * Precise Location Mapping: Block selection (Block 34, 36, 38, BH-1 to BH-3, GH-1, GH-2, Uni Mall, Central Library, etc.), floor level, and room/landmark.
  * Priority Levels: Low, Medium, High, Urgent.
  * Live character counter with input length validation (minimum 20 characters).
  * Evidence Photo Attachment with real-time thumbnail preview.
  * Anonymous Reporting toggle to protect student privacy.
* **Live Incident Registry & Feed:**
  * Instant search by Ticket ID (e.g. `LPU-CLN-101`) or keywords.
  * Segmented status filters: `All`, `Pending`, `In Progress`, `Resolved`.
  * **Community Voting:** Allows students to vote on active tickets to highlight recurring problems. Includes anti-spam protection (one vote per ticket per user, with vote withdrawal support).

### 2. Admin Operations Dashboard (`admin.html`)
* **Security & Authentication:**
  * Secured behind an administrative sign-in overlay.
  * Interactive password reveal toggle.
  * Session management handled through `sessionStorage`.
  * **Evaluation Credentials:**
    * **Username:** `admin`
    * **Password:** `ecoclean2026`
* **Real-Time Workload Metrics (KPIs):**
  * Total Reports, Awaiting Triage, In Progress, Resolved, and Critical/Urgent tallies with animated counters.
* **Dispatch & Triage Table:**
  * Multi-dimensional filtering by campus block, category, severity, and status.
  * Modal action dialog to update progress state (`Pending` &rarr; `In Progress` &rarr; `Resolved` &rarr; `Closed`), assign sanitation staff, and record resolution notes.
* **Analytics Visualizations:**
  * Responsive Canvas-rendered bar charts displaying category breakdown and zone distribution.
* **Data Portability:**
  * One-click CSV manifest generation (`.csv` export) with complete incident history.
  * Formatted print manifest stylesheet for physical record-keeping.

### 3. Design System & User Experience
* **Risograph & Print-Registration Aesthetic:** High-contrast tactile design inspired by editorial print and publication layout.
* **Ink Line Field Interactions:** Dynamic ink line underline progress on form input focus.
* **Circular Theme Transition:** Dark/Light theme switcher with an expanding circular ripple transition centered at the click coordinates.
* **Full Local Persistence:** Uses browser `localStorage` for complete CRUD operations with zero server configuration or database downtime.
* **GitHub Pages Ready:** Pure client-side static application architecture with zero external runtime dependencies.

---

## File Structure

```
├── index.html          # Student incident submission & tracking portal
├── admin.html          # Admin operations dashboard & authentication
├── 404.html            # Dedicated 404 Not Found error page
├── PRODUCT.md          # Product specification & user workflow documentation
├── DESIGN.md           # Risograph design system specification & tokens
├── README.md           # Project documentation and specifications
├── .gitignore          # Git exclusion rules
├── icons/              # Favicon and application SVG icons
├── css/
│   └── style.css       # Complete responsive styling & theme system
└── js/
    ├── data.js         # LocalStorage CRUD operations & seed demo records
    ├── student.js      # Student form validation, image upload & feed logic
    ├── admin.js        # Admin authentication, triage workflow & canvas charts
    └── theme.js        # Dark/light theme controller with circular expansion
```

---

## How to Run & Deploy

### Local Execution
1. Clone or download this repository:
   ```bash
   git clone https://github.com/itzSaptr/LPU-CLN-001.git
   cd LPU-CLN-001
   ```
2. Open `index.html` in any modern web browser (Chrome, Safari, Firefox, Edge). No local server or build tool required.

### Deploying on GitHub Pages
1. Navigate to the repository settings on GitHub (`Settings` &rarr; `Pages`).
2. Under **Build and deployment** &rarr; **Branch**, select `main` and root (`/`).
3. Click **Save**. The portal will be live at `https://itzSaptr.github.io/LPU-CLN-001/`.

---

## Technologies Used

* **HTML5:** Semantic document structuring, form validation APIs, Canvas graphics.
* **CSS3:** Custom properties (CSS variables), Grid & Flexbox layouts, circular clip-path keyframe transitions, print media queries.
* **JavaScript (ES6+):** DOM manipulation, client-side data persistence (`localStorage` & `sessionStorage`), File API, Blob CSV generation.
