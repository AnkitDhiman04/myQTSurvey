import { useState, useEffect, useRef } from 'react';

export default function FilterModal({ onClose }) {
  const [priceRange, setPriceRange] = useState([0, 200]);
  const modalRef = useRef(null);

  // Disable background scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className="fixed h-screen w-screen inset-0 z-100 flex items-center justify-center bg-[#00000057] bg-opacity-60">
      <div
        ref={modalRef}
        className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative max-h-[90vh] overflow-y-auto"
      >
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          &times;
        </button>

        <h2 className="text-xl font-semibold mb-4">Filters</h2>

        <div className="mb-4">
          <h3 className="font-medium mb-2">Category</h3>
          <button className="border px-3 py-1 rounded-full text-sm">eGifts +</button>
        </div>

        <div className="mb-4">
          <h3 className="font-medium mb-2">Price Range</h3>
          <input
            type="range"
            min="0"
            max="200"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
          />
          <input
            type="range"
            min="0"
            max="200"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
          />
          <div className="flex justify-between text-sm mt-1">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button className="text-red-500 text-sm" onClick={() => setPriceRange([0, 200])}>
            Clear filters
          </button>
          <button className="bg-pink-600 text-white px-4 py-2 rounded-full text-sm">
            Refine results
          </button>
        </div>
      </div>
    </div>
  );
}
