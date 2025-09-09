import { useState } from "react";
import {Cart} from "../type/Type1";
type Props = {
  onAdd: (cart: Cart) => void;
};
function CartForm({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState<'Đã thanh toán' | 'Chưa thanh toán'>('Chưa thanh toán');
   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const newCart: Cart = { id: Date.now(), name: text, price, status };
    onAdd(newCart);
    setText("");
    setPrice(0);
    setStatus('Chưa thanh toán');
};
  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Tên chủ hộ"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <input type="number" placeholder="Số tiền" value={price} onChange={(e) => setPrice(Number(e.target.value))}/>
      <select value={status} onChange={(e) => setStatus(e.target.value as 'Đã thanh toán' | 'Chưa thanh toán')}>
        <option value="Đã thanh toán">Đã thanh toán</option>
        <option value="Chưa thanh toán">Chưa thanh toán</option>
      </select>
      <button className="add-button" type="submit">Thêm</button>
    </form>
  );
}

export default CartForm;
