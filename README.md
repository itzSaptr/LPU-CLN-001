# LPU EcoClean

A campus sanitation and facility-operations portal for **Lovely Professional University**. Students can report cleanliness issues — restrooms, waste bins, labs, hostels, and more — and the facilities team tracks, prioritises, and resolves them through an admin dashboard.

## Features

- **Student Portal** — complaint submission with client-side validation, image upload, and a live community feed with status filters and upvoting
- **Admin Dashboard** — login-protected KPI cards, filterable complaint table, canvas charts (status & category distribution), CSV export, and print support
- **Dark / Light Theme** — animated circular-ripple toggle persisted in `localStorage`
- **Fully Responsive** — adapts at 1080px and 768px breakpoints
- **Zero Dependencies** — semantic HTML5, CSS3 custom properties, vanilla ES6 JavaScript; data persists in `localStorage` with no backend

## Project Structure

```
├── index.html        # Student portal
├── admin.html        # Admin dashboard
├── css/
│   └── style.css     # All styles (LPU corporate design tokens)
└── js/
    ├── data.js       # Storage layer, demo data, CRUD + stats
    ├── student.js    # Complaint form, feed rendering, voting, team modal, toast
    ├── admin.js      # KPIs, filters, charts, CSV export, action modal
    └── theme.js      # Dark/light toggle with circular ripple
```

## Getting Started

No build step required.

1. Clone the repo:
   ```bash
   git clone https://github.com/itzSaptr/LPU-CLN-001.git
   ```
2. Open `index.html` in a browser to use the **student portal**.
3. Open `admin.html` and log in to access the **admin dashboard**.

| | |
|---|---|
| Username | `admin` |
| Password | `ecoclean2026` |

## Tech Stack

- HTML5
- CSS3 (design tokens via custom properties, responsive grid, print media queries)
- Vanilla JavaScript (ES6)
- HTML5 Canvas API (charts — no library)
- Web Storage (localStorage)

## Team

**Saiyam Doegar** — `12611394` · `RK4P26SZB38`
Lovely Professional University · CSE326 · G12-EcoClean
