# Memory Genesis Competition 2026 Website

Premium, scroll-based event website for **Memory Genesis Competition 2026**.

## Stack
- `index.html` for page structure and content
- `styles.css` for black/blue futuristic visual system and responsive layout
- `app.js` for interactive behavior

## Implemented widgets
- Hero with countdown and key event metadata
- Scroll progress bar
- Reveal-on-scroll section transitions
- Track cards and prize cards
- Judge horizontal carousel controls
- Timeline strip
- FAQ accordion
- 3-step signup form with validation

## Signup behavior (current)
- Demo mode submission in browser
- Data saved to `localStorage` with key `betaFundHackSignup`
- Auto-generated application ID shown on success

## Local run
Open `index.html` directly, or use a static server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Organizer photo
Place the provided team photo at:
- `assets/beta-fund-community.jpg`

## Next integration
Replace the submit handler in `app.js` with a real backend call:
- `POST /api/signup`
- persist to Supabase/Firebase/Postgres
- trigger confirmation email (Resend/SendGrid)
