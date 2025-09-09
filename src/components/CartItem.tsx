import { Cart} from "../type/Type1";
type Props = {
  cart: Cart;
  onDelete: (id: number) => void;
  onSetStatus: (id: number) => void;
};
function CartItem({ cart, onDelete, onSetStatus }: Props) {
  return (
    <tr>
      <td>{cart.name}</td>
      <td>{cart.price.toLocaleString()} đ</td>
      <td>{cart.status}</td>
      <td className="actions">
        <button className="changStatus" onClick={() => onSetStatus(cart.id)}>
          Sửa
        </button>
        <button className="delete" onClick={() => onDelete(cart.id)}>
          Xóa
        </button>
      </td>
    </tr>
  );
}

export default CartItem;
