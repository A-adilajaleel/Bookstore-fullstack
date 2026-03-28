import React, { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { loginUser } from "../features/authSlice"
import toast from "react-hot-toast"

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" })
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleInput = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.username || !form.password) {
      toast.error("Please fill all fields ")
      return
    }

    try {
      const result = await dispatch(loginUser(form))

      if (loginUser.fulfilled.match(result)) {
        toast.success("Login successful ")
        navigate("/")
      } else {
        toast.error("Login failed ")
      }
    } catch (error) {
      toast.error("Something went wrong ")
      console.error(error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 ">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-sm flex flex-col gap-4 sm:gap-5"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800">
          Login
        </h1>

        <input
          type="text"
          name="username"
          placeholder="Enter username"
          value={form.username}
          onChange={handleInput}
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-sm sm:text-base"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleInput}
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-sm sm:text-base"
        />

        <button
          type="submit"
          className="bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-black transition duration-300 shadow text-sm sm:text-base"
        >
          Login
        </button>

        <p className="text-xs sm:text-sm text-center text-gray-500">
          Don’t have an account?{" "}
          <span className="text-gray-800 cursor-pointer hover:underline">
            Sign up
          </span>
        </p>
      </form>
    </div>
  )
}

export default Login