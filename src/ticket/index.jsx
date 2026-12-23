import Header from './Header';
import SeatMap from './SeatMap';
import BookingSummary from './BookingSummary';

export default function Ticket() {
  return (
    <main className="min-h-screen bg-[linear-gradient(rgba(8,10,15,0.92),rgba(8,10,15,0.96)),#252525] px-0 py-7 text-[#f5f5f5] [font-family:Arial,Helvetica,sans-serif]">
      <div className="mx-auto w-[94%] max-w-[1180px] pb-12">
        <Header />

        <div className="grid grid-cols-1 items-start gap-7 min-[821px]:grid-cols-[minmax(0,1.7fr)_minmax(270px,0.8fr)]">
          <section className="rounded-[10px] border border-[#414141] bg-[#17191f] p-[15px] min-[481px]:p-6">
            <div className="mx-auto mb-[34px] w-[85%] text-center">
              <div className="h-[18px] rounded-[50%_50%_5px_5px] bg-[linear-gradient(90deg,#ff9b45,#ffe16a,#ff9b45)] shadow-[0_8px_22px_#ffb14140]" />
              <p className="text-xs font-bold tracking-[3px] text-[#ffc83d]">
                SCREEN THIS WAY
              </p>
            </div>

            <SeatMap />

            <div className="mt-[26px] flex flex-wrap justify-center gap-[18px] text-[13px]">
              <span className="inline-flex items-center gap-[7px]">
                <i className="inline-block h-[13px] w-[13px] rounded-[2px] bg-[#f3f0df]" />
                Available
              </span>
              <span className="inline-flex items-center gap-[7px]">
                <i className="inline-block h-[13px] w-[13px] rounded-[2px] bg-[#36b957]" />
                Selected
              </span>
              <span className="inline-flex items-center gap-[7px]">
                <i className="inline-block h-[13px] w-[13px] rounded-[2px] bg-[#e44747]" />
                Booked
              </span>
            </div>
          </section>

          <BookingSummary />
        </div>
      </div>
    </main>
  );
}
