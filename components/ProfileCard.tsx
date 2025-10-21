'use client';

import { MapPinIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline';

interface Professional {
  id: string;
  name: string;
  address: string;
  bio: string;
  skills: string[];
  currentSpace: string;
  lookingFor: string[];
}

interface ProfileCardProps {
  professional: Professional;
}

export function ProfileCard({ professional }: ProfileCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start space-x-4 mb-4">
        <div className="h-16 w-16 bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white text-2xl font-semibold">{professional.name[0]}</span>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-1">{professional.name}</h3>
          <p className="text-gray-400 text-sm">{professional.address}</p>
        </div>
      </div>

      <p className="text-gray-300 text-sm mb-4 line-clamp-3">{professional.bio}</p>

      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-2">Skills</p>
        <div className="flex flex-wrap gap-2">
          {professional.skills.map((skill, index) => (
            <span
              key={index}
              className="bg-gray-900 text-gray-300 text-xs px-2 py-1 rounded border border-gray-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-2">Looking For</p>
        <div className="flex flex-wrap gap-2">
          {professional.lookingFor.map((item, index) => (
            <span
              key={index}
              className="bg-green-500 bg-opacity-10 text-green-500 text-xs px-2 py-1 rounded border border-green-500"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center text-gray-400 text-sm mb-4">
        <MapPinIcon className="h-4 w-4 mr-1" />
        <span>{professional.currentSpace}</span>
      </div>

      <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 font-medium flex items-center justify-center space-x-2">
        <ChatBubbleLeftIcon className="h-5 w-5" />
        <span>Connect</span>
      </button>
    </div>
  );
}
