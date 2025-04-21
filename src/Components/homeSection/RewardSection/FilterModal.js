'use client';
import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export default function FilterModal({ show, onClose, onApply }) {
  const modalRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(200);
  const min = 0;
  const max = 200;

  // 👉 Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (show) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [show, onClose]);

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxValue - 1);
    setMinValue(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minValue + 1);
    setMaxValue(value);
  };

  const clearFilters = () => {
    setSelectedCategory(null);
    setMinValue(min);
    setMaxValue(max);
  };

  const handleRefineResults = () => {
    if (onApply) {
      onApply({ min: minValue, max: maxValue, category: selectedCategory });
    }
    onClose();
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-[#00000057] bg-opacity-50 z-50 flex items-center justify-center">
      <div
        ref={modalRef}
        className="bg-white w-full max-w-[34rem] rounded-2xl p-6 shadow-xl relative"
      >
        {/* Close Button */}
        <button onClick={onClose} className="absolute right-4 top-4">
          <X size={24} />
        </button>

        {/* Filters Header */}
        <h2 className="text-xl font-bold mb-4">Filters</h2>

        {/* Category Section */}
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Category</h3>
          {selectedCategory ? (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white rounded-full text-sm">
              {selectedCategory}
              <button
                onClick={() => setSelectedCategory(null)}
                className="ml-2 text-white hover:text-red-400"
              >
                ×
              </button>
            </span>
          ) : (
            <button
              onClick={() => setSelectedCategory('eGifts')}
              className="px-3 py-1 bg-gray-200 text-black rounded-full text-sm"
            >
              + Add eGifts
            </button>
          )}
        </div>

        {/* Price Range Section */}
        <div className="w-full my-10">
          <h2 className="text-lg font-semibold mb-4">Price Range</h2>
          <div className="flex justify-between text-sm font-medium mb-2">
            <span>${minValue}</span>
            <span>${maxValue}</span>
          </div>
          <div className="relative h-2 bg-gray-200 rounded-full">
            <div
              className="absolute h-2 bg-rose-500 rounded-full"
              style={{
                left: `${(minValue / max) * 100}%`,
                right: `${100 - (maxValue / max) * 100}%`,
              }}
            />
            <input
              type="range"
              min={min}
              max={max}
              value={minValue}
              onChange={handleMinChange}
              className="absolute w-full h-2 bg-transparent appearance-none pointer-events-none"
            />
            <input
              type="range"
              min={min}
              max={max}
              value={maxValue}
              onChange={handleMaxChange}
              className="absolute w-full h-2 bg-transparent appearance-none pointer-events-none"
            />
          </div>

          {/* Custom thumb styling */}
          <style jsx>{`
            input[type='range']::-webkit-slider-thumb {
              pointer-events: auto;
              -webkit-appearance: none;
              appearance: none;
              height: 24px;
              width: 24px;
              background-color: #e5e7eb;
              border-radius: 9999px;
              border: 2px solid #d1d5db;
              cursor: grab;
              box-shadow: 0 0 0 1px #0003;
            }

            input[type='range']::-moz-range-thumb {
              pointer-events: auto;
              height: 24px;
              width: 24px;
              background-color: #e5e7eb;
              border-radius: 9999px;
              border: 2px solid #d1d5db;
              cursor: grab;
            }
          `}</style>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={clearFilters}
            className="text-sm text-gray-600 underline"
          >
            Clear filters
          </button>
          <button
            onClick={() => {
              handleRefineResults(); 
              onClose(); 
            }}
            className="bg-[#F14D5D] hover:bg-[#d93849] text-white font-semibold px-5 py-2 rounded-full text-sm"
          >
            Refine results
          </button>
        </div>
      </div>
    </div>
  );
}
