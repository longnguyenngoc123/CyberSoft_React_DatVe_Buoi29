import { onBook } from './slice';
import { useDispatch, useSelector } from 'react-redux';

export default function Seat({ seatProp }) {
  const dispatch = useDispatch();

  const bookingInfo = useSelector(
    (state) => state.ticketReducer.userBooking
  );

  const selected = bookingInfo.books.find(
    (book) => book.soGhe === seatProp.soGhe
  );

  let seatClass = "bg-[#f5f5dc] text-black";

  if (seatProp.daDat) {
    seatClass = "bg-[#e9424d] text-white";
  }
  else if (selected) {
    seatClass = "bg-[#2db55d] text-white";
  }

  return (
    <button
      disabled={seatProp.daDat}
      className={`w-10 h-10 rounded font-semibold ${seatClass}`}
      type="button"
      onClick={() => {
        dispatch(onBook({
          soGhe: seatProp.soGhe,
          gia: seatProp.gia
        }));
      }}
    >
      {seatProp.soGhe}
    </button>
  );
}
