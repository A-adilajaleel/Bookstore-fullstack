import { configureStore } from "@reduxjs/toolkit";
import authReducer from './features/authSlice'
import bookreducer from"./features/BookSlice"
export const store = configureStore({
    reducer:{
        auth:authReducer,
        book:bookreducer
    }
})