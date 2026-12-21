import "./addon-quantity.css";
import { Minus, Plus } from "../atoms/StudioIcons";
import { units } from "../../utils/projectEstimate";
import { formatRupiah } from "../../utils/documentEngine";

export default function AddonQuantity({ item, onChange }) {
  const unit = units[item.id];
  if (!unit) return null;
  return (
    <div className="addon-quantity">
      <button type="button" aria-label={"Kurangi " + unit.label} disabled={item.quantity <= 1}
        onClick={() => onChange(item.quantity - 1)}><Minus size={16}/></button>
      <span>{item.quantity} {unit.label}</span>
      <button type="button" aria-label={"Tambah " + unit.label} disabled={item.quantity >= unit.max}
        onClick={() => onChange(item.quantity + 1)}><Plus size={16}/></button>
      <strong>{formatRupiah(item.minPrice)}</strong>
    </div>
  );
}
