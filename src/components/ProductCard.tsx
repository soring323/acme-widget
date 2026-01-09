import type { Product } from '../lib';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

const colorMap: Record<string, string> = {
  R01: 'bg-red-500',
  G01: 'bg-green-500',
  B01: 'bg-blue-500',
};

export function ProductCard({ product, quantity, onAdd, onRemove }: ProductCardProps) {
  const bgColor = colorMap[product.code] || 'bg-gray-500';

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className={`${bgColor} h-32 flex items-center justify-center`}>
        <div className="w-16 h-16 bg-white/20 rounded-lg" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-2">Code: {product.code}</p>
        <p className="text-lg font-bold text-gray-900 mb-3">${product.price.toFixed(2)}</p>
        
        <div className="flex items-center gap-2">
          <button
            onClick={onRemove}
            disabled={quantity === 0}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center font-bold text-gray-600 transition-colors"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold">{quantity}</span>
          <button
            onClick={onAdd}
            className="w-8 h-8 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center font-bold transition-colors"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
