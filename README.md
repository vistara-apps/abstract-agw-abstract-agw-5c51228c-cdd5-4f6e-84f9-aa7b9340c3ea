# Co-Work Connect

A decentralized co-working space discovery and booking platform built on Abstract L2 with Abstract Global Wallet (AGW) integration.

## Features

- **On-Demand Space Booking**: Search, view, and book co-working spaces for hourly or daily durations
- **Personalized Space Matching**: Find workspaces tailored to your preferences and needs
- **Hyperlocal Professional Directory**: Connect with professionals in your workspace
- **Gig & Opportunity Board**: Post and find freelance gigs and collaborations

## Tech Stack

- **Frontend**: Next.js 15 with App Router, React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW) with social login support
- **Styling**: Tailwind CSS
- **State Management**: Wagmi v2, Viem v2, React Query

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Global Wallet Integration

This dApp uses Abstract Global Wallet (AGW) for seamless user authentication and blockchain interactions:

- **Social Login**: Users can sign up with email, Google, Apple, or passkeys
- **Gasless Transactions**: Account abstraction enables gasless bookings and interactions
- **Cross-Application Wallet**: User accounts work across all Abstract applications
- **Scalable**: Designed to support 100M+ users

## Smart Contract Interactions

The dApp interacts with smart contracts for:

- Space bookings with payment
- Gig posting and applications
- Professional profile management

All transactions are processed gaslessly via AGW's account abstraction.

## Deployment

Build the production application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Network Details

- **Chain**: Abstract Testnet
- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## License

MIT
