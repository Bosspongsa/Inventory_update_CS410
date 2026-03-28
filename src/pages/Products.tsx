import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductsProps {
  products: Product[];
  addProduct: (name: string, price: number, quantity: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  deleteProduct: (id: number) => void;
}

export const Products = ({
  products,
  addProduct,
  updateQuantity,
  deleteProduct,
}: ProductsProps) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !price || !quantity) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    const priceNum = parseFloat(price);
    const quantityNum = parseInt(quantity);

    if (priceNum <= 0 || quantityNum < 0) {
      alert('ราคาต้องมากกว่า 0 และจำนวนต้องไม่ติดลบ');
      return;
    }

    addProduct(name, priceNum, quantityNum);
    setName('');
    setPrice('');
    setQuantity('');
  };

  // กรองสินค้าตามคำค้นหา
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-800">🛍️ จัดการสินค้า</h1>
          <Link
            to="/"
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            ← กลับหน้าหลัก
          </Link>
        </div>

        {/* ฟอร์มเพิ่มสินค้า */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">เพิ่มสินค้าใหม่</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ชื่อสินค้า
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="เช่น เสื้อยืด"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ราคา (บาท)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                จำนวนเริ่มต้น
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="0"
                min="0"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
              >
                เพิ่มสินค้า
              </button>
            </div>
          </form>
        </div>

        {/* ช่องค้นหา */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🔍 ค้นหาสินค้า
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="พิมพ์ชื่อสินค้าที่ต้องการค้นหา..."
          />
        </div>

        {/* รายการสินค้า */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            รายการสินค้าทั้งหมด ({filteredProducts.length})
          </h2>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
              <p className="text-lg">
                {searchTerm ? 'ไม่พบสินค้าที่ค้นหา' : 'ยังไม่มีสินค้าในระบบ'}
              </p>
              <p className="text-sm mt-2">
                {!searchTerm && 'เริ่มต้นโดยเพิ่มสินค้าใหม่ด้านบน'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className={`border rounded-lg p-4 transition-all hover:shadow-md ${
                    product.quantity === 0
                      ? 'bg-red-50 border-red-200'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  {/* หัวการ์ด */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-800">
                        {product.name}
                      </h3>
                      {product.quantity === 0 && (
                        <span className="inline-block px-2 py-1 text-xs font-medium bg-red-200 text-red-800 rounded mt-1">
                          สินค้าหมด
                        </span>
                      )}
                    </div>
                  </div>

                  {/* รายละเอียด */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">ราคา:</span>
                      <span className="font-medium text-gray-800">
                        ฿{product.price.toLocaleString('th-TH', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">จำนวน:</span>
                      <span className="font-medium text-gray-800">
                        {product.quantity} ชิ้น
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">มูลค่ารวม:</span>
                      <span className="font-semibold text-indigo-600">
                        ฿{(product.price * product.quantity).toLocaleString('th-TH', {
                          minimumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  </div>

                  {/* ปุ่มควบคุม */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(product.id, -1)}
                      className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                      disabled={product.quantity === 0}
                    >
                      [-] ลด
                    </button>
                    <button
                      onClick={() => updateQuantity(product.id, 1)}
                      className="flex-1 px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                    >
                      [+] เพิ่ม
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`ต้องการลบสินค้า "${product.name}" ใช่หรือไม่?`)) {
                          deleteProduct(product.id);
                        }
                      }}
                      className="px-3 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
