'use client';

import { useAccount } from 'wagmi';
import { MapPinIcon, ClockIcon, UsersIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { isConnected } = useAccount();

  return (
    <section className="bg-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-white mb-6">
            Discover Your Perfect Workspace
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Book co-working spaces on-demand, connect with professionals, and find opportunities in your local community.
          </p>

          {!isConnected && (
            <div className="bg-gray-900 rounded-lg p-8 max-w-2xl mx-auto border border-gray-700">
              <p className="text-gray-300 mb-4">
                Connect your Abstract Global Wallet to get started
              </p>
              <p className="text-sm text-gray-400">
                Sign up once using email, social accounts, or passkeys. Your account works across all Abstract applications.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
              <MapPinIcon className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Hyperlocal Discovery</h3>
              <p className="text-gray-400">Find spaces and professionals nearby with personalized matching</p>
            </div>

            <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
              <ClockIcon className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Flexible Booking</h3>
              <p className="text-gray-400">Book hourly or daily without long-term commitments</p>
            </div>

            <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
              <UsersIcon className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Professional Network</h3>
              <p className="text-gray-400">Connect with talent and find collaboration opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
