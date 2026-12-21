import { useSelector, useDispatch } from "react-redux";
import { onSeat } from "./slice";

export default function SeatMap() {

  const dispatch = useDispatch();
  const seatList = useSelector((state) => state.ticketReducer.listSeat);
  const userBooking = useSelector((state) => state.ticketReducer.userBooking);

  const renderSeatRow = () => {
    return (seatList.map((seatRow) => {
      return (
        <div key={seatRow.hang} className="seat-row">
        <span className="row-label">{seatRow.hang}</span>
        <div className="seat-grid">
          {seatRow.danhSachGhe.map((seat, index) => {
            let seatClass = "";
            const isBooked = userBooking.books.find((seatBook) => seatBook.soGhe === seat.soGhe);
            if (isBooked) {
              seatClass = "seat selected"
            }

            else {
              seatClass = seat.daDat ? "seat booked" : "seat";
            }
            return (
              <button key={seat.soGhe} className={seatClass}
              type="button"
              disabled={seat.daDat}
              onClick={() => dispatch(onSeat({soGhe: seat.soGhe, gia: seat.gia}))}>{index + 1}</button>
            )
          })}
        </div>
      </div>
      )
    }))
  }
  
  const renderSeatCol = () => {
    const seatList = useSelector((state) => state.ticketReducer.listSeat[0].danhSachGhe);
    const seatLength = seatList.length;
    const result = [];
    for (let i = 0; i < seatLength; i++) {
      result.push(
        <span key={i}>{i}</span>
      );
    }
    return (result);
  }


  return (
    <div className="seat-map">
      <div className="seat-row numbers">
        <span></span>
        <div className="seat-grid">
          {renderSeatCol()}
        </div>
      </div>

     {renderSeatRow()}
    </div>
  );
}
