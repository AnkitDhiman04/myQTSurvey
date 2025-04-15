'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react'; // Make sure lucide-react is installed

export default function SortDropdown({ onChange }) {
  const [selected, setSelected] = useState('Featured');
  const [open, setOpen] = useState(false);

  const options = [
    'Featured',
    'Fastest',
    'Highest Paying',
    'Lowest Paying',
    'Ratings',
  ];
  
  
  const handleSelect = (option) => {
    setSelected(option);
    setOpen(false);
    onChange?.(option);
  };

  return (
    <div className="relative inline-block text-left py-10">
      <button
        onClick={() => setOpen(!open)}
        className={`inline-flex justify-between items-center w-22 rounded-xl border px-4 py-2 text-sm font-medium shadow-sm transition-all duration-200 ${
          open ? 'border-red-500' : 'border-gray-300'
        } bg-white `}
      >
        <span className='font-bold'>Sort </span>
        <ChevronDown
          className={`ml-2 w-4 h-4 transition-transform duration-200 ${
            open ? 'rotate-180 text-red-500' : 'rotate-0 text-gray-500'
          }`}
        />
      </button>

      {open && (
        <ul className="absolute z-10 mt-2 p-2 w-40 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          {options.map((option) => (
            <li
              key={option}
              onClick={() => handleSelect(option)}
              className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                selected === option ? 'bg-red-500 text-white font-medium' : 'text-gray-700'
              }`}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
