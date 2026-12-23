import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { onSuccess, onRemove } from "./slice";


export default function BookingSummary() {

  const dispatch = useDispatch();

  const bookingInfo = useSelector((state) => state.ticketReducer.userBooking);

  const [name, setName] = useState("");

  const renderBookInfo = () => {
    if (bookingInfo.books.length === 0) {
      return (<tr><td colSpan="3" className="empty-message">No seats selected</td></tr>);
    }
    else {
      return (
        bookingInfo.books.map((info) => {
          return (<tr key={info.soGhe}>
            <td>{info.soGhe}</td>
            <td>{info.gia}</td>
            <td>
              <button 
                className="remove-btn" 
                type="button"
                onClick={() => dispatch(onRemove({ soGhe: info.soGhe, gia: info.gia }))}
              >
                X
              </button>
            </td>
          </tr>)
        })
      )
    }
  }

  const confirmBooking = () => {
    alert(`Thank you user ${name}. Booking success, total pay: ${bookingInfo.total} đ`);
  }

  return (
    <aside className="summary">
      <h2>YOUR BOOKING</h2>

      <label htmlFor="customer-name">Customer name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} id="customer-name" type="text" placeholder="Enter your name" />

      <h3>Selected seats</h3>
      <table>
        <thead>
          <tr><th>Seat</th><th>Price</th><th>Remove</th></tr>
        </thead>
        <tbody>
          {renderBookInfo()}
        </tbody>
        <tfoot>
          <tr><th>Total</th><th colSpan="2">{bookingInfo.total} đ</th></tr>
        </tfoot>
      </table>

      <button
        onClick={
          () => {
            confirmBooking();
            dispatch(onSuccess());
            setName("");
          }
        }
        className="confirm"
        type="button"
        disabled={bookingInfo.books.length === 0 || name.trim() === ""}
      >CONFIRM BOOKING</button>
    </aside>
  );
}
