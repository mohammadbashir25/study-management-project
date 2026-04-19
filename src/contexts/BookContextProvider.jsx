import React, {useEffect, useReducer} from 'react'
import {BookContext} from './BookContext'
import { Bookreducer } from '../reducers/BookReducer'

const BookContextProvider = ({children}) => {
  const [books, dispatch] = useReducer(Bookreducer,[],()=>{
    const localData = localStorage.getItem('my_books');
    return localData ? JSON.parse(localData) : [];
  })

  useEffect(()=>{
    localStorage.setItem('my_books', JSON.stringify(books))
  },[books])
  return (
    <BookContext.Provider value={{books, dispatch}}>
      {children}
    </BookContext.Provider>
  )
}

export default BookContextProvider
