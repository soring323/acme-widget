interface BasketSummaryProps {
  subtotal: number;
  discount: number;
  deliveryCost: number;
  total: number;
  itemCount: number;
  onClear: () => void;
}

export function BasketSummary({
  subtotal,
  discount,
  deliveryCost,
  total,
  itemCount,
  onClear,
}: BasketSummaryProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Your Basket</h2>
        {itemCount > 0 && (
          <button
            onClick={onClear}
            className="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {itemCount === 0 ? (
        <p className="text-gray-500 text-center py-8">Your basket is empty</p>
      ) : (
        <div className="space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal ({itemCount} items)</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-gray-600">
            <span>Delivery</span>
            <span>{deliveryCost === 0 ? 'FREE' : `$${deliveryCost.toFixed(2)}`}</span>
          </div>

          <div className="border-t pt-3 mt-3">
            <div className="flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
        <h3 className="font-semibold text-indigo-900 mb-2">Delivery Info</h3>
        <ul className="text-sm text-indigo-700 space-y-1">
          <li>• Orders under $50: $4.95 delivery</li>
          <li>• Orders $50-$89.99: $2.95 delivery</li>
          <li>• Orders $90+: FREE delivery</li>
        </ul>
      </div>

      <div className="mt-4 p-4 bg-green-50 rounded-lg">
        <h3 className="font-semibold text-green-900 mb-2">Special Offer</h3>
        <p className="text-sm text-green-700">
          Buy one Red Widget, get the second half price!
        </p>
      </div>
    </div>
  );
}
