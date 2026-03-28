import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { registerUser } from "../features/authSlice"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

const Register = () => {
  const navigate = useNavigate()
  const dp = useDispatch()

  const [formdata, setFormdata] = useState({ username: "", email: "", password: "" })

  const handleInput = (e) => {
    const { name, value } = e.target
    setFormdata((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const { username, email, password } = formdata

    if (!username || !email || !password) {
      toast.error("Please fill all details ❌")
      return
    }

    try {
      const result = await dp(registerUser(formdata))

      if (registerUser.fulfilled.match(result)) {
        toast.success("User registered successfully 🎉")
        navigate("/login")
      } else {
        toast.error("Registration failed ❌")
      }
    } catch (error) {
      toast.error("Something went wrong ⚠️")
      console.error(error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form 
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-sm p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col gap-4 sm:gap-5"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800">
          Create Account
        </h1>

        <input 
          type="text" 
          placeholder="Enter your name"  
          value={formdata.username} 
          name="username" 
          onChange={handleInput}
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-sm sm:text-base"
        />

        <input 
          type="email"
          placeholder="Enter your email address" 
          value={formdata.email} 
          name="email" 
          onChange={handleInput}
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-sm sm:text-base"
        />

        <input 
          type="password"
          placeholder="Enter your password" 
          value={formdata.password} 
          name="password" 
          onChange={handleInput}
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-sm sm:text-base"
        />

        <button 
          type="submit"
          className="bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-black transition duration-300 shadow"
        >
          Register
        </button>

        <p className="text-xs sm:text-sm text-center text-gray-500">
          Already have an account?{" "}
          <span 
            onClick={() => navigate('/login')}
            className="text-gray-800 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  )
}

export default Register