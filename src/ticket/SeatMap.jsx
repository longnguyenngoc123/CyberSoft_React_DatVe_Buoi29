import Seat from "./Seat";
import { useSelector } from "react-redux";

// nfn: quick arrow function

export default function SeatMap() {

  const seatList = useSelector((state) => state.ticketReducer.listSeat);    

  const renderSeatRow = () => {
    return seatList[0].danhSachGhe.map((seat) => {
      return (<span key={seat.soGhe}>{seat.soGhe}</span>)
    })
  }

  const renderFullSeat = () => {
    return seatList.map((seat) => {
        if (seat.hang !== "") {
          return (
            <div key={seat.hang} className="seat-row">
              <span className="row-label">{seat.hang}</span>
              <div className="seat-grid">
                  {seat.danhSachGhe.map((dsSeat) => {
                    return (<Seat key={dsSeat.soGhe} seatProp={dsSeat} />)
                  })}
              </div>
          </div>
          )
        }
    })
  }

  return (
    <div className="seat-map">
      <div className="seat-row numbers">
        <span></span>
        <div className="seat-grid">
          {renderSeatRow()}
        </div>
      </div>
        
      {renderFullSeat()}
    </div>
  );
}
