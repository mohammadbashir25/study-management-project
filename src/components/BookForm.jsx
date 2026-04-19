import React, { useContext, useState } from 'react'
import { BookContext } from '../contexts/BookContext'
import { Bookreducer } from '../reducers/BookReducer';

const BookForm = () => {
    const {dispatch} = useContext(BookContext);
    const [title, setTitle] = useState();
    const [author, setAuthor] = useState();

    const handleSubmit = (e)=>{
        e.preventDefault();
        dispatch({type:'ADD_BOOK', book:{
          title,
          author
        }})
        setTitle('')
        setAuthor('')
    }
  return (
    <div>
      <form onSubmit={handleSubmit}
      className='flex rounded-md flex-col w-175 bg-black/15 box-border justify-center px-1 py-2 mt-1'
      >
        <input type="text" 
        className='input-style'
        required 
        value={title}
        placeholder='book title'
        onChange={(e)=>{setTitle(e.target.value)}}
        />
        <input type="text"
        className='input-style'
        required
        value={author}
        placeholder='Author'
        onChange={(e)=>{setAuthor(e.target.value)}}
        />
        <input type="submit" value={'Add Book'} 
        className='mx-2.5 mt-2 mb-2  my-auto bg-[#eee] px-5 py-2 rounded-md' 
        />
      </form>
    </div>
  )
}

export default BookForm
