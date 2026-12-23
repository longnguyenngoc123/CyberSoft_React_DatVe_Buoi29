import React, { useState } from 'react'
import { onBook } from './slice'
import { useDispatch, useSelector } from "react-redux";

export default function Seat(prop) {

  const dispatch = useDispatch();

  const bookingInfo = useSelector(
    (state) => state.ticketReducer.userBooking
  );

  const { seatProp } = prop;
  const selected = bookingInfo.books.find(
    (book) => book.soGhe === seatProp.soGhe
  );

  let seatClass = "seat";

  if (seatProp.daDat) {
    seatClass = "seat booked"
  }
  else if (selected) {
    seatClass = "seat selected"
  }


  return (
    <button
      disabled={seatProp.daDat}
      className={seatClass}
      type="button"
      onClick={
        () => {
          dispatch(onBook({ soGhe: seatProp.soGhe, gia: seatProp.gia }))  
        }
      }
    >{seatProp.soGhe}
    </button>
  )
}
