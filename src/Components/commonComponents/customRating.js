import React from 'react';

export const CustomStarRating = ({ average }) => {
  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((i) => {
        let isFull = average >= i;
        let isHalf = average >= i - 0.5 && average < i;

        return (
          <div key={i} className="relative w-5 h-5">
            {/* Gray Star (background) */}
            <span className="text-gray-300 absolute top-[-8px] left-0 text-[22px]">★</span>

            {/* Yellow Star (foreground) */}
            {isFull && (
              <span className="text-yellow-400 absolute top-[-8px] left-0 text-[22px]">★</span>
            )}

            {isHalf && (
              <span className="text-yellow-400 absolute top-[-8px] left-0 overflow-hidden text-[22px] w-[45%] inline-block">
                ★
              </span>
            )}
          </div>
        );
      })}

      {/* Optional: Rating number */}
    </div>
  );
};
