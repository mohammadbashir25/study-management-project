import React, { useContext } from 'react'
import BookDetails from './BookDetails'
import { BookContext } from '../contexts/BookContext'
const BookList = () => {
  const {books} = useContext(BookContext)
  return books.length ? (
    <div className='flex w-[98%] justify-center items-center max-w-176
    max-h-80 overflow-auto [scrollbar-gutter:stable] scrollbar-thin
    '>
      <ul className='w-full'>
        {books.map((book)=>{
          return <BookDetails book={book} key={book.id}/>
        })}
      </ul>
    </div>
  ):(
    <div>
      <h1 className='text-xl text-white items-center my-12'>You have no books to read feel free..</h1>
    </div>
  )
}

export default BookList
