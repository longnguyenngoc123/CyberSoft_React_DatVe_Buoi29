import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { onSuccess, onRemove } from './slice';

export default function BookingSummary() {
  const dispatch = useDispatch();
  const bookingInfo = useSelector((state) => state.ticketReducer.userBooking);
  const [name, setName] = useState('');

  const renderBookInfo = () => {
    if (bookingInfo.books.length === 0) {
      return (
        <tr>
          <td colSpan="3" className="px-2 py-3 text-center text-[#aaa]">
            No seats selected
          </td>
        </tr>
      );
    }

    return bookingInfo.books.map((info) => (
      <tr key={info.soGhe}>
        <td className="border border-[#555] px-2 py-3">{info.soGhe}</td>
        <td className="border border-[#555] px-2 py-3">{info.gia}</td>
        <td className="border border-[#555] px-2 py-3">
          <button
            className="cursor-pointer border-0 bg-transparent p-0 text-lg font-bold text-red-500 hover:text-red-400"
            type="button"
            aria-label={`Remove seat ${info.soGhe}`}
            onClick={() =>
              dispatch(onRemove({ soGhe: info.soGhe, gia: info.gia }))
            }
          >
            X
          </button>
        </td>
      </tr>
    ));
  };

  const confirmBooking = () => {
    alert(`Thank you user ${name}. Booking success, total pay: ${bookingInfo.total} đ`);
  };

  const confirmDisabled = bookingInfo.books.length === 0 || name.trim() === '';

  return (
    <aside className="rounded-[10px] border border-[#414141] bg-[#17191f] p-[15px] min-[481px]:p-6">
      <h2 className="mb-[22px] text-2xl font-bold text-[#ffd21f]">
        YOUR BOOKING
      </h2>

      <label
        htmlFor="customer-name"
        className="mb-[7px] mt-3 block text-[13px]"
      >
        Customer name
      </label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        id="customer-name"
        type="text"
        placeholder="Enter your name"
        className="w-full rounded border border-[#555] bg-[#292c32] p-[11px] text-white outline-none placeholder:text-[#888] focus:border-[#ffad24]"
      />

      <h3 className="mb-3 mt-[26px] text-lg font-bold">Selected seats</h3>
      <table className="w-full border-collapse text-[13px]">
        <thead className="text-[#ffd21f]">
          <tr>
            <th className="border border-[#555] px-2 py-3 text-left">Seat</th>
            <th className="border border-[#555] px-2 py-3 text-left">Price</th>
            <th className="border border-[#555] px-2 py-3 text-left">Remove</th>
          </tr>
        </thead>
        <tbody>{renderBookInfo()}</tbody>
        <tfoot className="text-[#ffd21f]">
          <tr>
            <th className="border border-[#555] px-2 py-3 text-left">Total</th>
            <th colSpan="2" className="border border-[#555] px-2 py-3 text-left">
              {bookingInfo.total} đ
            </th>
          </tr>
        </tfoot>
      </table>

      <button
        onClick={() => {
          confirmBooking();
          dispatch(onSuccess());
          setName('');
        }}
        className={`mt-[22px] w-full rounded p-[13px] font-bold transition-colors ${
          confirmDisabled
            ? 'cursor-not-allowed bg-[#555] text-[#aaa]'
            : 'cursor-pointer bg-[#ffad24] text-[#171717] hover:bg-[#ffc04d]'
        }`}
        type="button"
        disabled={confirmDisabled}
      >
        CONFIRM BOOKING
      </button>
    </aside>
  );
}
