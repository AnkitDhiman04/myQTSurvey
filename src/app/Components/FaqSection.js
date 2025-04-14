// FAQ.jsx
'use client';

import { useState } from 'react';



export default function FAQ({ question, answer, isOpen, onClick }) {
  // const handleChange = (panel) => (event, isExpanded) => {
  //   setExpanded(isExpanded ? panel : null);
  // };

  // const getIcon = (panel) => (
  //   <span className="text-2xl font-bold">{expanded === panel ? "−" : "+"}</span>
  // );

  return (
    <div className="w-full border-b border-gray-300 py-4">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={onClick}
      >
        <h3 className="text-lg font-semibold text-gray-800">{question}</h3>
        <span className="text-xl font-bold">{isOpen ? '-' : '+'}</span>
      </div>
      // {isOpen && <p className="mt-2 text-gray-600">{answer}</p>}
        {isOpen && (
        <div
          className="mt-2 text-gray-600"
          dangerouslySetInnerHTML={{ __html: answer }}
        />
      )}
    </div>
  );
}
