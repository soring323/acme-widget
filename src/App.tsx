import { products } from './lib';
import { useBasket } from './hooks/useBasket';
import { ProductCard, BasketSummary } from './components';

function App() {
  const {
    subtotal,
    discount,
    deliveryCost,
    total,
    items,
    itemCounts,
    addItem,
    removeItem,
    clearBasket,
  } = useBasket();

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-indigo-600 text-white py-6 shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold">Acme Widget Co</h1>
          <p className="text-indigo-200 mt-1">The leading provider of quality widgets</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((product) => (
                <ProductCard
                  key={product.code}
                  product={product}
                  quantity={itemCounts[product.code] || 0}
                  onAdd={() => addItem(product.code)}
                  onRemove={() => removeItem(product.code)}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <BasketSummary
              subtotal={subtotal}
              discount={discount}
              deliveryCost={deliveryCost}
              total={total}
              itemCount={items.length}
              onClear={clearBasket}
            />
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 text-gray-400 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>&copy; 2026 Acme Widget Co. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App
