import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

const Navbar = () => {
  const user = useSelector((s) => s.auth.user)
  const dp = useDispatch()

  return (
    <nav className='bg-white shadow-md px-6 py-4 flex justify-between items-center'>
      
      <h1 className="font-bold text-xl text-gray-800 tracking-wide">
         Book Store
      </h1>

      <div className="flex gap-6 items-center text-gray-700 font-medium">

        {user ? (
          <>
            <Link 
              to="/" 
              className="hover:text-black transition"
            >
              Home
            </Link>

            <Link 
              to="/book" 
              className="hover:text-black transition"
            >
              Add Book
            </Link>

            


            <button 
              onClick={() => dp(logout())}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-black transition shadow-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link 
              to="/login" 
              className="hover:text-black transition"
            >
              Login
            </Link>

            <Link 
              to="/register" 
              className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-black transition shadow-sm"
            >
              Register
            </Link>
          </>
        )}

      </div>
    </nav>
  )
}

export default Navbar