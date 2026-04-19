import React, { useContext } from 'react'
import { BookContext } from '../contexts/BookContext'

const BookDetails = ({book}) => {
    const {dispatch} = useContext(BookContext);
  return (
    <div className='w-full'>
      <li onClick={()=>dispatch({type:'DELETE_BOOK', id: book.id})}
        className='bg-black/10 w-full  max-w-175 text-white text-md p-2 rounded-md mb-1 cursor-pointer hover:line-through hover:opacity-70 transition px-2.5'
        >
        <div className='font-bold text-[20px]'>{book.title}</div>
        <div className='text-gray-100'>{book.author}</div>
      </li>
    </div>
  )
}

export default BookDetails
