@AGENTS.md

# CoachKit — Build Brief

## What We're Building
CoachKit: Session package billing for independent coaches, personal trainers, and tutors.

## The Problem
Independent coaches sell session packages (e.g., "10 yoga sessions for $400") but track everything in their head, Venmo notes, or messy spreadsheets. They:
- Forget to invoice clients
- Lose track of how many sessions remain
- Miss renewal moments (when client hits 0 sessions)
- Chase payment awkwardly after sessions happen

## The Solution
CoachKit = package creation + Stripe payment link + session tracking + renewal alerts

## User Flows

### Coach Flow:
1. Creates a package template (name, sessions, price)
2. Assigns to a client → generates /pay/[token] link
3. Shares link → client pays via Stripe Checkout
4. Dashboard shows: all clients, sessions used, sessions remaining
5. When client reaches 2 sessions left → dashboard highlights "Renewal Due"

### Client Flow:
1. Receives /pay/[token] link from coach
2. Sees package details (e.g., "10 Personal Training Sessions - $400")
3. Enters name + email + pays via Stripe Checkout
4. After payment → confirmation page with session tracking link /track/[token]
5. /track/[token] = simple public page showing sessions used/remaining

## Pages to Build

1. **/** — Homepage
   - Hero: "Stop losing track of session packages. Get paid upfront."
   - Subhead: "The simplest way to sell and track coaching packages."
   - Feature grid: Sell packages | Track sessions | Auto-renew reminders
   - Pricing section (see below)
   - CTA: "Start Free" button

2. **/demo** — Interactive demo
   - Pre-populated coach: "Jordan Miller, Strength & Conditioning"
   - Shows 4 clients with packages:
     - Sarah K. — 10 sessions, 7 used, 3 remaining (green)
     - Mike P. — 5 sessions, 5 used, 0 remaining (red "Renew Now")
     - Alex T. — 8 sessions, 2 used, 6 remaining (green)
     - Jamie L. — 10 sessions, 8 used, 2 remaining (yellow "Renewal Due")
   - Clickable "Mark Session Used" button (updates count in localStorage)
   - Clickable "Send Renewal" button (shows success toast)
   - "New Client Package" button (opens modal with package creation form)

3. **/pay/[token]** — Client payment page
   - Use token: "demo-jordan-sarah"
   - Shows: Package name, session count, coach name, price
   - "Pay $400.00" button → links to Stripe test checkout OR shows a simulated checkout modal
   - If no Stripe key: show a beautiful fake checkout modal that completes and shows confirmation
   - After "payment": redirect to /track/[token]

4. **/track/[token]** — Client session tracker (public, no login)
   - Shows: Client name, package name, sessions used vs total
   - Visual progress bar (e.g., "7/10 sessions used")
   - "Contact Coach" link
   - When 0 remaining: "You've used all your sessions! Ask your coach about renewing."

5. **/pricing** — Pricing page
   - Solo: $12/mo — unlimited clients, unlimited packages, Stripe integration
   - Studio: $29/mo — up to 5 coaches, shared dashboard, team analytics
   - vs Mindbody ($129/mo), TrueCoach ($19/mo), generic Square/Stripe ($0 but no tracking)

6. **/signup** — Waitlist/signup page
   - Email + first name form
   - "I'm a [personal trainer / yoga instructor / tutor / life coach / other]" dropdown
   - "Join 400+ coaches on the waitlist" social proof
   - Stores to Supabase waitlist table

## Design System
- Color: Deep teal (#0D9488) + warm white/off-white backgrounds
- NOT the standard indigo/purple that every other build uses
- Professional, calming — coaches want to project confidence to clients
- Clean sans-serif (Geist or Inter)
- Card-based layout
- Mobile-first (coaches check their phone between sessions)

## Tech Stack
- Next.js 14 + TypeScript + Tailwind CSS
- App Router
- Supabase for waitlist (table: `coachkit_waitlist` with id, email, name, coach_type, created_at)
- For Stripe: Use Stripe test mode if STRIPE_SECRET_KEY env var exists, otherwise build a beautiful simulated checkout flow that FEELS real
- Deploy: vercel (--prod)

## Supabase Setup
Create the waitlist table in the existing Supabase project or use a simple fetch to a Supabase REST endpoint. If Supabase isn't configured, store signups in localStorage as fallback.

## Stripe Integration
**THIS IS THE PRIORITY.** Even if it's test mode:
1. Check if STRIPE_SECRET_KEY is available
2. If yes: create a real Stripe Checkout session via /api/checkout route
3. If no: build a beautiful simulated checkout modal that:
   - Shows card number field (pre-filled with 4242 4242 4242 4242)
   - Shows expiry/CVC fields
   - Has "Pay $X.XX" button
   - Simulates 2-second processing → success state
   - LOOKS like a real payment form

The goal: someone looking at the demo should believe this product can actually take payments.

## Repo Name
henry-coachkit

## GitHub
Push to: github.com/kevinelliott/henry-coachkit (create if needed)

## Deploy
Vercel: henry-coachkit.vercel.app

## Quality Bar
Score: Target 9.0+
- Is the demo interactive and visceral? Check.
- Does the value prop land in 5 seconds? Check.
- Does it look like a real funded product? Check.
- Can it (appear to) take money? YES — this is the priority.
- Is the audience fresh? Yes (coaches/trainers never built for).
