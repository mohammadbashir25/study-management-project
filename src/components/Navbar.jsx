import React, { useContext } from 'react'
import { BookContext } from '../contexts/BookContext'

const Navbar = () => {
    const {books} = useContext(BookContext);
  return (
    <div className='bg-[#6d3d6d] m-5 p-5 w-screen  max-w-175 text-[#eee] flex justify-center items-center flex-col rounded-md'>
        <h1 className='text-3xl font-bold mb-4 tracking-wide'>Bashir Reading List</h1>
        <p className='text-xl'>Currently You have { books.length } Books to get through...</p>
    </div>
  )
}

export default Navbar
