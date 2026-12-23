import data from "./data.json";

import { createSlice } from "@reduxjs/toolkit";

// rxslice: (Quick build redux slice)

const initialState = {
  listSeat: data,
  userBooking: { books: [], total: 0 },
};

const ticketSlice = createSlice({
  name: "ticketSlice",
  initialState,
  reducers: {
    onBook: (state, action) => {
      const { payload } = action;
      const book = {
        soGhe: payload.soGhe,
        gia: payload.gia,
      };

      const index = state.userBooking.books.findIndex(
        (seat) => seat.soGhe === book.soGhe,
      );
      if (index == -1) {
        state.userBooking.books.push(book);
        state.userBooking.total += book.gia;
      } else {
        state.userBooking.books.splice(index, 1);
        state.userBooking.total -= book.gia;
      }
    },
    onSuccess: (state, action) => {
      state.userBooking = { books: [], total: 0 };
    },
    onRemove: (state, action) => {
      const { payload } = action;
      const book = {
        soGhe: payload.soGhe,
        gia: payload.gia,
      };
      const index = state.userBooking.books.findIndex((seat) => seat.soGhe === book.soGhe);
      if (index !== -1) {
        state.userBooking.books.splice(index, 1);
        state.userBooking.total -= book.gia;
      }
    }
  },
});

export const { onBook, onSuccess, onRemove } = ticketSlice.actions;

export default ticketSlice.reducer;
