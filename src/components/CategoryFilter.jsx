import React from 'react'

const CategoryFilter = ({categories,selectedCategory,onSelectCategory}) => {
  return (
    <div className='mb-6'>
      <h2 className="text-xl font-bold mb-3">Categories</h2>
      <div className="flex flex-wrap gap-2">
        <button onClick={()=>onSelectCategory('All')} className={`px-4 py-2 rounded-full text-sm font-medium ${selectedCategory === 'All'?'bg-blue-600 text-white':'bg-gray-200 text-gray-700 hover:bg-gray-300'} transition-colors `}>All</button>

        {categories.map(category=>{
            <button className={`px-4 py-2 rounded-full text-sm font-medium ${selectedCategory===category ?'bg-blue-600 text-white':'bg-gray-200 text-gray-700 hover:bg-gray-300'} transition-colors`}>{category}</button>
        })}
      </div>
    </div>
  )
}

export default CategoryFilter;
