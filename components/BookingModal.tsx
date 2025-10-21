'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { XMarkIcon, CalendarIcon, ClockIcon } from '@heroicons/react/24/outline';
import { parseEther } from 'viem';

interface Space {
  id: string;
  name: string;
  type: string;
  address: string;
  hourlyRate: number;
  dailyRate: number;
  amenities: string[];
  capacity: number;
  available: boolean;
}

interface BookingModalProps {
  space: Space;
  onClose: () => void;
}

const BOOKING_CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000' as const;

const BOOKING_ABI = [
  {
    name: 'bookSpace',
    type: 'function',
    stateMutability: 'payable',
    inputs: [
      { name: 'spaceId', type: 'string' },
      { name: 'startTime', type: 'uint256' },
      { name: 'endTime', type: 'uint256' },
    ],
    outputs: [],
  },
] as const;

export function BookingModal({ space, onClose }: BookingModalProps) {
  const { address } = useAccount();
  const [bookingType, setBookingType] = useState<'hourly' | 'daily'>('hourly');
  const [selectedDate, setSelectedDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [duration, setDuration] = useState(1);

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const totalCost = bookingType === 'hourly' 
    ? space.hourlyRate * duration 
    : space.dailyRate * duration;

  const handleBooking = async () => {
    if (!address || !selectedDate) return;

    const startDateTime = new Date(`${selectedDate}T${startTime}`).getTime() / 1000;
    const endDateTime = bookingType === 'hourly'
      ? startDateTime + (duration * 3600)
      : startDateTime + (duration * 86400);

    try {
      writeContract({
        address: BOOKING_CONTRACT_ADDRESS,
        abi: BOOKING_ABI,
        functionName: 'bookSpace',
        args: [space.id, BigInt(startDateTime), BigInt(endDateTime)],
        value: parseEther(totalCost.toString()),
      });
    } catch (error) {
      console.error('Booking error:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto">
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white">Book {space.name}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {isSuccess ? (
            <div className="text-center py-8">
              <div className="bg-green-500 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Booking Confirmed!</h4>
              <p className="text-gray-300 mb-4">Your space has been successfully booked.</p>
              {hash && (
                <a
                  href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-400 text-sm"
                >
                  View on Abstract Explorer →
                </a>
              )}
              <button
                onClick={onClose}
                className="mt-6 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Booking Type
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setBookingType('hourly')}
                    className={`p-4 rounded-lg border ${
                      bookingType === 'hourly'
                        ? 'border-green-500 bg-green-500 bg-opacity-10 text-white'
                        : 'border-gray-700 bg-gray-900 text-gray-400'
                    }`}
                  >
                    <ClockIcon className="h-6 w-6 mx-auto mb-2" />
                    <p className="font-medium">Hourly</p>
                    <p className="text-sm">${space.hourlyRate}/hr</p>
                  </button>
                  <button
                    onClick={() => setBookingType('daily')}
                    className={`p-4 rounded-lg border ${
                      bookingType === 'daily'
                        ? 'border-green-500 bg-green-500 bg-opacity-10 text-white'
                        : 'border-gray-700 bg-gray-900 text-gray-400'
                    }`}
                  >
                    <CalendarIcon className="h-6 w-6 mx-auto mb-2" />
                    <p className="font-medium">Daily</p>
                    <p className="text-sm">${space.dailyRate}/day</p>
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
                />
              </div>

              {bookingType === 'hourly' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
                  />
                </div>
              )}

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Duration ({bookingType === 'hourly' ? 'hours' : 'days'})
                </label>
                <input
                  type="number"
                  min="1"
                  max={bookingType === 'hourly' ? '12' : '30'}
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
                  className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
                />
              </div>

              <div className="bg-gray-900 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">Rate</span>
                  <span className="text-white">
                    ${bookingType === 'hourly' ? space.hourlyRate : space.dailyRate}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">Duration</span>
                  <span className="text-white">
                    {duration} {bookingType === 'hourly' ? 'hour(s)' : 'day(s)'}
                  </span>
                </div>
                <div className="border-t border-gray-700 pt-2 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">Total</span>
                    <span className="text-green-500 font-bold text-xl">${totalCost}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleBooking}
                disabled={!selectedDate || isPending || isConfirming}
                className={`w-full py-3 rounded-lg font-medium ${
                  !selectedDate || isPending || isConfirming
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                {isPending || isConfirming ? 'Processing...' : `Book for $${totalCost}`}
              </button>

              <p className="text-xs text-gray-400 mt-4 text-center">
                Transaction will be processed gaslessly via Abstract Global Wallet
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
