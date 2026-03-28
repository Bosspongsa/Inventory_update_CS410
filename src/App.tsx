import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useInventory } from './hooks/useInventory';
import { Dashboard } from './pages/Dashboard';
import { Products } from './pages/Products';

function App() {
  const {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
    totalItems,
    totalValue,
    outOfStock,
  } = useInventory();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              totalItems={totalItems}
              totalValue={totalValue}
              outOfStock={outOfStock}
              products={products}
            />
          }
        />
        <Route
          path="/products"
          element={
            <Products
              products={products}
              addProduct={addProduct}
              updateQuantity={updateQuantity}
              deleteProduct={deleteProduct}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
