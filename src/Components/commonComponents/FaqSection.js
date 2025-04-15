// FAQ.jsx
'use client';

import { useEffect } from 'react';



export default function FAQ({ question, answer, isOpen, onClick }) {

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClick(); 
      }, 10000); 

      return () => clearTimeout(timer);
    }
  }, [isOpen, onClick]);

  return (
    <div className="w-full max-w-[67rem] mx-auto border-b border-gray-300 py-4">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={onClick}
      >
        <h3 className="text-lg font-semibold text-gray-800">{question}</h3>
        <span className="text-xl font-bold">{isOpen ? '-' : '+'}</span>
      </div>
       {/* {isOpen && <p className="mt-2 text-gray-600">{answer}</p>} */}
        {isOpen && (
        <div
          className="mt-2 text-gray-600"
          dangerouslySetInnerHTML={{ __html: answer }}
        />
      )}
    </div>
  );
}