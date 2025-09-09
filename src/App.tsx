import { useState, useEffect } from "react";
import {Cart} from "./type/Type1";
import CartForm from "./components/CartForm";
import CartList from "./components/CartList";
import "./App.css";

function App() {
  const [carts, setCarts] = useState<Cart[]>(() => {
    const saved = localStorage.getItem("carts");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("carts", JSON.stringify(carts));
  }, [carts]);

  const addProduct = (cart: Cart) => {
    const newCart: Cart = { ...cart, id: Date.now() };
    setCarts([...carts, newCart]);
  }
  const toggleProduct = (id: number) => {
    setCarts(
      carts.map((carts) =>
        carts.id === id ? { ...carts, status: carts.status === 'Đã thanh toán' ? 'Chưa thanh toán' : 'Đã thanh toán' } : carts
      )
    );
  };
const changeStatus = (id: number) => {
    setCarts(
      carts.map((carts) =>
        carts.id === id ? { ...carts, status: carts.status === 'Đã thanh toán' ? 'Chưa thanh toán' : 'Đã thanh toán' } : carts
      )
    );
  } 
  const deleteCart = (id: number) => {
    setCarts(carts.filter((carts) => carts.id !== id));
  };
  return (
    <>
     <h1>Quản lý hóa đơn tiền điện</h1>
      <CartForm onAdd={addProduct} />
      <CartList carts={carts}  onDelete={deleteCart} onSetStatus={changeStatus} />
    </>
  )
}

export default App
