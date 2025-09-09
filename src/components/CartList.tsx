import {Cart} from "../type/Type1";
import CartItem from "./CartItem";
type Props = {
  carts:Cart[];
  onDelete: (id: number) => void;
  onSetStatus: (id: number) => void;
};
function CartList({ carts, onDelete, onSetStatus }: Props) {
    return (
    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>Tên chủ hộ</th>
            <th>Tiền điện</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {carts.length > 0 ? (
            carts.map((carts) => (
              <CartItem
                key={carts.id}
                cart={carts}
                onDelete={onDelete}
                onSetStatus={onSetStatus}
              />
            ))
          ) : (
            <tr>
              <td colSpan={4} className="empty-row">
                Không có 
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

}
export default CartList;
