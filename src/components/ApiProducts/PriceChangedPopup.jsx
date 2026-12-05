import Currency from "../Currency/Currency";

/**
 * Shown when the backend refuses an order because the price moved between the
 * page being loaded and the customer pressing the button (HTTP 409, with
 * error_code PRICE_CHANGED).
 *
 * Confirming re-sends the order carrying the NEW price, and that is precisely
 * what makes the backend accept it -- the prices matching IS the confirmation.
 * There is deliberately no "confirmed" flag, because a flag would let a forged
 * payload name its own price.
 */
const PriceChangedPopup = ({ change, onConfirm, onCancel, loading }) => {
  const language = localStorage.getItem("language");
  const en = language === "en";

  if (!change) return null;

  const wentUp = !!change.increased;

  // z-[200]: the order-confirmation PopUp this appears over is z-[100], and it
  // stays open behind this dialog.
  return (
    <div className="fixed inset-0 flex items-center justify-center z-[200]">
      <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
      <div className="relative z-10 bg-white rounded-lg p-8 max-w-md w-11/12 md:w-2/4 text-center">
        <p className="text-lg font-bold">
          {en ? "The price has changed" : "لقد تغير السعر"}
        </p>
        <p className="mt-2 text-sm text-gray-600">
          {en
            ? "The price changed while you were on this page. Please review it and confirm to continue."
            : "تغير السعر أثناء وجودك على هذه الصفحة. يرجى مراجعته والتأكيد للمتابعة."}
        </p>

        <div className="mt-5 flex items-center justify-center gap-4">
          <div>
            <span className="block text-xs text-gray-500">
              {en ? "Old price" : "السعر السابق"}
            </span>
            <span className="line-through text-gray-500">
              <Currency number={change.old_total} currency={change.currency} />
            </span>
          </div>
          <span className="text-xl text-gray-400">&#8594;</span>
          <div>
            <span className="block text-xs text-gray-500">
              {en ? "New price" : "السعر الجديد"}
            </span>
            <span className={`font-bold ${wentUp ? "text-Pink" : "text-green-600"}`}>
              <Currency number={change.new_total} currency={change.currency} />
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={onConfirm}
            disabled={loading}
            className="bg-Pink hover:bg-red-700 disabled:opacity-60 text-white text-md font-bold py-2 px-5 rounded"
          >
            {loading
              ? en
                ? "Please wait..."
                : "يرجى الانتظار..."
              : en
              ? "Confirm and order"
              : "تأكيد وإتمام الطلب"}
          </button>
          <button
            onClick={onCancel}
            disabled={loading}
            className="bg-gray-300 hover:bg-gray-400 disabled:opacity-60 text-black text-md font-bold py-2 px-5 rounded"
          >
            {en ? "Cancel" : "إلغاء"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PriceChangedPopup;
