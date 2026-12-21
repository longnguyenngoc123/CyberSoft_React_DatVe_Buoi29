import { configureStore } from "@reduxjs/toolkit"
import ticketReducer from "./../ticket/slice"

export const store = configureStore({
    reducer: {
        ticketReducer
    }
})