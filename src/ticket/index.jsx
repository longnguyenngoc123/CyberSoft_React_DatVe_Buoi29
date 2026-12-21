import Header from "./Header";
import SeatMap from "./SeatMap";
import BookingSummary from "./BookingSummary";

export default function Ticket() {
  return (
    <main className="page">
          <Header />
    
          <div className="layout">
            <section className="cinema">
              <div className="screen-wrap">
                <div className="screen"></div>
                <p>SCREEN THIS WAY</p>
              </div>
    
              <SeatMap />
    
              <div className="legend">
                <span><i className="available"></i> Available</span>
                <span><i className="selected"></i> Selected</span>
                <span><i className="booked"></i> Booked</span>
              </div>
            </section>
    
            <BookingSummary />
          </div>
        </main>
  )
}
