# Mindlift – Fitness & Coaching Platform

Eine moderne, vollständig funktionierende Fitness-Coaching-Website mit KI-Assistant, Shop, Services und Kontaktseite.

## 🚀 Features

✅ **Home Page** — Hero-Section mit ansprechendem Design
✅ **Das Team** — Über-Seite mit Teaminfos und Bild
✅ **Shop** — 6 Merchandise-Produkte mit Preisen & Warenkorb-Buttons
✅ **Dienstleistungen** — 4 Coaching-Pakete mit Preisen und Coach-Übersicht
✅ **Kontakt** — Kontakt-Formular, Infos, Social Links, Google-Map
✅ **Minder AI Chat** — Floating-Button mit KI-Fitness-Assistant (Training, Ernährung, Motivation, Mental Health)
✅ **Responsive Design** — Optimiert für alle Geräte (Mobile, Tablet, Desktop)
✅ **Moderne UI** — Dark Theme mit Orange-Akzenten, Glasmorphism, Gradients

## 📁 Projektstruktur

```
gym guide/
├── index.html              # Home Page
├── about.html              # Team Page
├── shop.html               # Shop Page
├── services.html           # Services/Coaching Page
├── contact.html            # Contact Page
├── styles.css              # Shared styles (navbar, logo, global)
├── about.css               # Team page styles
├── shop.css                # Shop page styles
├── services.css            # Services page styles
├── contact.css             # Contact page styles
├── minder-chat.html        # Minder chat snippet (included in HTML)
├── minder-chat.css         # Chat button & modal styles
├── minder-chat.js          # Chat logic & Q&A
├── contact-form.js         # Contact form validation
├── assets/
│   └── services-bg.jpg     # Services page background (add your image here)
└── README.md               # This file
```

## 🛠 Technologie-Stack

- **HTML5** — Semantische Markup
- **CSS3** — Flexbox, Grid, Animations, Gradients, Glasmorphism
- **Vanilla JavaScript** — No frameworks needed
- **Google Fonts** — Poppins (modern typography)
- **Unsplash API** — Dynamic background images
- **Google Maps Embed** — Kontakt-Seite

## 📦 Installation & Setup (Lokal)

1. **Projektordner öffnen:**
   ```bash
   cd "c:\Users\Office\OneDrive\gym guide"
   ```

2. **Alle Dateien in diesem Ordner sind bereit** — einfach `index.html` im Browser öffnen.

3. **Optional: Minder-Chat testen:**
   - Öffne `index.html` im Browser
   - Klick auf den orangenen 💬 Button unten rechts
   - Stell Fragen zu Training, Ernährung, Motivation, Mental Health

## 🌐 Live auf GitHub Pages (Kostenlos)

### Schritt 1: GitHub Account erstellen
- Gehe zu [github.com](https://github.com)
- Klick "Sign up" und erstelle einen kostenlosen Account
- Verifiziere deine Email

### Schritt 2: Neues Repository erstellen
- Klick auf "+" (oben rechts) → "New repository"
- Repository Name: `mindlift` (oder dein gewünschter Name)
- Beschreibung: "Fitness & Coaching Platform"
- Wähle "Public"
- Klick "Create repository"

### Schritt 3: Dateien hochladen
- Im neuen Repository: Klick "Add file" → "Upload files"
- Ziehe alle Dateien aus deinem lokalen Ordner rein (`index.html`, `styles.css`, alle JS/CSS/HTML Dateien, `assets/` Ordner)
- Gib eine Commit-Message ein (z. B. "Initial commit: Mindlift website")
- Klick "Commit changes"

### Schritt 4: GitHub Pages aktivieren
- Gehe in Repository-Settings (oben rechts: "Settings")
- Links im Menü: "Pages" (oder "GitHub Pages")
- Unter "Source" wähle: "Deploy from a branch"
- Branch: "main" | Folder: "/ (root)"
- Klick "Save"

### Schritt 5: Website ist LIVE! 🎉
- Nach 1-2 Minuten siehst du einen Link: `https://dein-github-username.github.io/mindlift`
- Teile diesen Link — deine Website ist jetzt öffentlich zugänglich!

## 📋 Checklist vor Deployment

- [ ] `contact.html` — echte Email-Adresse & Telefon eintragen
- [ ] `contact.html` — Google Maps Koordinaten anpassen (falls gewünscht)
- [ ] `assets/services-bg.jpg` — dein Bild hochladen (derzeit Unsplash Query-URL)
- [ ] `index.html` & andere Seiten — Teams-Bilder ersetzen (derzeit Unsplash-Links)
- [ ] Alle Links doppelt prüfen (funktionieren sie alle?)
- [ ] Auf Handy testen (responsive Design)

## 🔧 Häufige Anpassungen

**Kontakt-Email ändern:**
- Öffne `contact.html`
- Suche nach `info@mindlift.de` und ersetze mit deiner Email

**Coaching-Preise ändern:**
- Öffne `services.html`
- Suche nach Preisen (z. B. "€99 / Monat") und passe an

**Farben ändern:**
- Suche in `styles.css` nach `#ff6400` (Orange) und ersetze mit deiner Lieblingsfarbe
- CSS Hex-Farbcodes: [colorhexa.com](https://www.colorhexa.com)

**Minder Chat Fragen hinzufügen:**
- Öffne `minder-chat.js`
- Suche nach `fitnessAnswers` und füge neue Q&A hinzu

## 📞 Support

**Probleme beim Deployment?**
1. Prüfe, ob alle Dateien im Repository hochgeladen sind
2. Warte 2-3 Minuten nach dem Commit (GitHub baut die Seite)
3. Prüfe GitHub Pages Settings (Settings → Pages → Source sollte "main" sein)

**Bilder laden nicht?**
- Falls lokale Bilder fehlen, nutzt die Website Unsplash-Query-URLs
- Lade deine Bilder hoch und ersetze die URLs in den HTML-Dateien

## 📊 Analytics & SEO (Optional später)

- Google Analytics hinzufügen (kostenlos)
- SEO-Metadaten in `<head>` ergänzen
- Sitemap erstellen für besseres Google-Indexing

## 📝 Lizenz

Dieses Projekt ist für private Nutzung. Frei verwendbar und anpassbar.

---

**Fragen?** Alles in dieser README erklärt — viel Erfolg mit Mindlift! 🚀💪
