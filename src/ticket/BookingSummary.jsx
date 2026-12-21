import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { onSuccess } from "./slice";

export default function BookingSummary() {

  const dispatch = useDispatch();

  const userBooking = useSelector((state) => state.ticketReducer.userBooking);
  const total = userBooking.total;
  const userBookingList = userBooking.books;
  const [name, setName] = useState("");

  const renderBookingBoard = () => {
    if (userBookingList.length === 0) {
       return (
        <tr><td colSpan="2" className="empty-message">No seats selected</td></tr>
      )
    }
    return (
      userBookingList.map((booking) => (
        <tr key={booking.soGhe}>
          <td>{booking.soGhe}</td>
          <td>{booking.gia}</td>
      </tr>
      ))
    )
  }

  const confirmBooking = () => {
    alert(`Thank you user ${name}. Booking success, total pay: ${total} đ`);
  }

  return (
    <aside className="summary">
      <h2>YOUR BOOKING</h2>

      <label htmlFor="customer-name">Customer name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} id="customer-name" type="text" placeholder="Enter your name" />

      <h3>Selected seats</h3>
      <table>
        <thead>
          <tr><th>Seat</th><th>Price</th></tr>
        </thead>
        <tbody>
          {renderBookingBoard()}
        </tbody>
        <tfoot>
          <tr><th>Total</th><th>{total} đ</th></tr>
        </tfoot>
      </table>

      <button onClick={
        () => {
          confirmBooking();
          dispatch(onSuccess());
          setName("");
        }} 
        className="confirm"
        type="button"
        disabled={userBooking.total === 0 || name.trim() === ""}
        >CONFIRM BOOKING</button>
    </aside>
  );
}
