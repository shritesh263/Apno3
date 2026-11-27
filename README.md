# PranaCare Dental & Smile Clinic

> [!TIP]
> **Live Website:** **[https://pno30.vercel.app/](https://pno30.vercel.app/)**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-pno30.vercel.app-0d9488?style=for-the-badge&logo=vercel&logoColor=white)](https://pno30.vercel.app/)

A responsive, client-ready business website built for **PranaCare Dental & Smile Clinic** (Baner, Pune) as part of the **ApnoAI — Project First Client** assignment.

## Features

- **Mobile-First Responsive Layout**: Sticky glassmorphic navbar with a mobile drawer menu, hero section with trust metrics, about section, 3 core service cards, patient testimonials, contact/hours card, and footer.
- **Brand Palette & Dark Mode Toggle**: Custom CSS variables (`--brand`, `--brand-dark`) with a persistent Light/Dark mode toggle saved to `localStorage` and synced with system preferences.
- **Smooth Scroll & Reveal Animations**: `IntersectionObserver`-based reveal transitions (with `prefers-reduced-motion` support) and active navigation highlighting on scroll.
- **Interactive Appointment Booking Form**:
  - Client-side validation for patient name, 10-digit phone number, service selection, and upcoming dates.
  - One-click **"Book this service"** buttons on service cards that scroll to `#contact` and pre-fill the selected service.
  - Confirmation summary card with a pre-filled **Send Details on WhatsApp** action and toast notifications.
- **Floating WhatsApp Quick-Chat Button**: Always-accessible button for instant clinic inquiries.

## Project Structure

```text
Apno3/
├── index.html   # Semantic HTML5 page structure and content
├── styles.css   # Theme tokens, responsive layout, and dark mode styles
├── script.js    # Dark mode, mobile menu, scroll animations, and form logic
└── README.md    # Project documentation
```

## Customization

- **Brand Colors**: Edit `--brand` and `--brand-dark` inside `:root` at the top of `styles.css`.
- **Clinic Details & Services**: Update clinic name, address, phone (`tel:` / `wa.me`), hours, and service cards in `index.html`.
- **Form Backend (Optional)**: Add a Formspree endpoint (`action="https://formspree.io/f/YOUR_ID" method="POST"`) on `#bookingForm` in `index.html` if you want email submissions routed directly to an inbox.

## Local Preview

Open `index.html` directly in Chrome, or serve locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment (Vercel / Netlify Drop)

1. Push `index.html`, `styles.css`, `script.js`, and `README.md` to a public GitHub repository.
2. On **Vercel**, import the repository, select **Framework Preset: Other**, and click **Deploy**.
3. Alternatively, drag the project folder onto **Netlify Drop** (`app.netlify.com/drop`).

---

Built by **Shritesh** &bull; ApnoAI Intern &bull; [apnoai.com](https://apnoai.com)
