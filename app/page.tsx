'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { SpaceGrid } from '@/components/SpaceGrid';
import { GigBoard } from '@/components/GigBoard';
import { NetworkDirectory } from '@/components/NetworkDirectory';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main>
        <Hero />
        {isConnected && (
          <>
            <SpaceGrid />
            <GigBoard />
            <NetworkDirectory />
          </>
        )}
      </main>
    </div>
  );
}
