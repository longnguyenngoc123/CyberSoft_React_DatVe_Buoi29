import Seat from './Seat';
import { useSelector } from 'react-redux';

export default function SeatMap() {
  const seatList = useSelector((state) => state.ticketReducer.listSeat);

  const renderSeatRow = () => {
    return seatList[0].danhSachGhe.map((seat) => (
      <span key={seat.soGhe}>{seat.soGhe}</span>
    ));
  };

  const renderFullSeat = () => {
    return seatList.map((seat) => {
      if (seat.hang !== '') {
        return (
          <div
            key={seat.hang}
            className="mb-[9px] grid grid-cols-[18px_minmax(0,1fr)] items-center gap-[5px] min-[481px]:grid-cols-[24px_minmax(0,1fr)] min-[481px]:gap-2"
          >
            <span className="text-center text-xs text-[#ffdf35]">
              {seat.hang}
            </span>
            <div className="grid grid-cols-12 gap-1 min-[481px]:gap-[7px]">
              {seat.danhSachGhe.map((dsSeat) => (
                <Seat key={dsSeat.soGhe} seatProp={dsSeat} />
              ))}
            </div>
          </div>
        );
      }
      return null;
    });
  };

  return (
    <div className="mx-auto w-full max-w-[560px]">
      <div className="mb-[9px] grid grid-cols-[18px_minmax(0,1fr)] items-center gap-[5px] min-[481px]:grid-cols-[24px_minmax(0,1fr)] min-[481px]:gap-2 [&>span]:text-center [&>span]:text-xs [&>span]:text-[#ffdf35]">
        <span />
        <div className="grid grid-cols-12 gap-1 text-center text-xs text-[#ffdf35] min-[481px]:gap-[7px]">
          {renderSeatRow()}
        </div>
      </div>
      {renderFullSeat()}
    </div>
  );
}
