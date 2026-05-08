# Arc Modern

A modern Arc Network dashboard prototype built with Next.js for a cleaner programmable money experience.

## Overview

Arc Modern is an interactive MVP focused on presenting Arc-style crypto UX in a way that feels cleaner, faster, and easier to understand.

Instead of a plain landing page, this prototype already includes live client-side interactions for the main product flows:

- wallet connection entry point
- bridge panel
- swap panel
- send payment panel
- unified balance view
- responsive dark glassmorphism dashboard UI

The goal of this project is to move toward a production-ready Arc app experience, starting from a polished frontend and progressively wiring real onchain actions.

## Current Features

### Interactive dashboard
- Clickable action cards for:
  - Bridge USDC
  - Swap assets
  - Send payments
  - Unified balance
- Dynamic content panel that changes based on selected flow
- Action-specific CTA buttons

### Wallet UX
- Basic injected wallet connect flow
- Designed for MetaMask or similar EVM wallet extensions
- Toast notifications for connect success or failure

### Transaction input layer
- Source chain selector
- Destination chain selector
- Amount input
- Recipient / target input

### Product positioning
- Arc Testnet presentation
- USDC-as-gas framing
- Unified balance concept
- Fast finality and agent-ready product messaging

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- Sonner

## Why this project exists

Most crypto dashboards are functional but ugly, overloaded, or confusing.

Arc Modern explores a better direction:

- cleaner visual hierarchy
- clearer action flows
- better programmable money storytelling
- easier user onboarding
- a frontend foundation that can later connect to real Arc infrastructure

## Project Status

Current state:

- production build working
- deployed locally on VPS for live preview
- public temporary tunnel preview used for testing
- UI is interactive
- real onchain bridge / swap / send execution is not fully wired yet

So right now this is best described as:

**an interactive product MVP, not a fully complete production dApp yet**

## Local Development

Install dependencies:

```bash
npm install
```

Run dev mode:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Production Run

Build the app:

```bash
npm run build
```

Start production server:

```bash
npm run start -- --hostname 0.0.0.0 --port 3020
```

## Next Steps

Planned upgrades:

- proper wallet connection layer
- Arc network configuration
- live balance reads
- real bridge flow integration
- real swap flow integration
- real send transaction flow
- better mobile UX polish
- deployment to a stable public URL

## Repository Structure

```bash
src/app/page.tsx       # main interactive Arc dashboard page
src/app/layout.tsx     # app shell and toaster setup
src/app/globals.css    # global styling
public/                # static assets
```

## Notes

This repo was built as a fast-moving prototype with strong AI-assisted iteration for UI building, testing, and workflow speed.

If you want to turn this into a full product, the next milestone is connecting these flows to live Arc-compatible infrastructure.
