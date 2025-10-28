'use client'
import React from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'


const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  const visiblePages = [1, 2, 3] // You can make this dynamic later if needed

  return (
    <div className="flex items-center justify-center gap-3 text-sm text-gray-700 my-4">
      {/* Prev Button */}
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className={`flex items-center gap-1 ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-600 hover:text-blue-600'}`}
      >
        <FaArrowLeft size={12} />
        Prev
      </button>

      {/* Page Numbers */}
      {visiblePages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-8 h-8 border rounded ${currentPage === page ? 'border-blue-500 text-blue-500' : 'text-gray-600 hover:text-blue-600 hover:border-blue-400'}`}
        >
          {page}
        </button>
      ))}

      {/* Ellipsis and Total Pages */}
      <span className="text-gray-500">of {totalPages}</span>

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={`flex items-center gap-1 ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-gray-600 hover:text-blue-600'}`}
      >
        Next
        <FaArrowRight size={12} />
      </button>
    </div>
  )
}

export default Pagination
