import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getBooks , updateBook } from '../features/BookSlice'

import Card from '../Components/Card'

const Home = () => {

  const disp = useDispatch()
  const books = useSelector((s) => s.book.books)

  useEffect(() => {
    disp(getBooks())
  }, [disp])

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-8 text-center">
        Book Store
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {books.map((book) => (
          <Card key={book.id} book={book} />
        ))}

      </div>

    </div>
  )
}

export default Home