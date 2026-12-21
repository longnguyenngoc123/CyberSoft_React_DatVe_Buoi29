import { createSlice } from "@reduxjs/toolkit";
import data from "./data.json"


const initialState = {
    listSeat: data,
    userBooking: {books: [], total: 0},
}

const ticketSlice = createSlice({
    name: "ticketSlice",
    initialState,
    reducers: {
        onSeat: (state,action) => {
            const {payload} = action;
            const book = {
                soGhe: payload.soGhe,
                gia: payload.gia
            }
            const index = state.userBooking.books.findIndex((seat) => seat.soGhe === book.soGhe);
            if (index == -1) {
                state.userBooking.books.push(book);
                state.userBooking.total += book.gia;
            }

            else {
                state.userBooking.books.splice(index, 1);
                state.userBooking.total -= book.gia;
            }
        },

        onSuccess: (state, action) => {
            state.userBooking = {books: [], total: 0};
        }
    },
})

export const {onSeat, onSuccess} = ticketSlice.actions
export default ticketSlice.reducer;