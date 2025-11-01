import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const Pagination = () => {
  return (
    <div className="flex justify-center items-center mt-8 text-sm text-brand-text font-medium">
      <button className="p-2 hover:bg-gray-100 rounded-md disabled:opacity-50" aria-label="First page">
        <ChevronsLeft size={16} />
      </button>
      <button className="p-2 hover:bg-gray-100 rounded-md disabled:opacity-50" aria-label="Previous page">
        <ChevronLeft size={16} />
      </button>
      <div className="flex items-center mx-2 sm:mx-4">
        <button className="px-3 py-1 bg-gray-100 rounded-md font-bold text-brand-brown">1</button>
        <button className="px-3 py-1 hover:bg-gray-100 rounded-md hidden sm:block">2</button>
        <button className="px-3 py-1 hover:bg-gray-100 rounded-md hidden sm:block">3</button>
      </div>
      <button className="p-2 hover:bg-gray-100 rounded-md" aria-label="Next page">
        <ChevronRight size={16} />
      </button>
      <button className="p-2 hover:bg-gray-100 rounded-md" aria-label="Last page">
        <ChevronsRight size={16} />
      </button>
    </div>
  );
};

export default Pagination;
