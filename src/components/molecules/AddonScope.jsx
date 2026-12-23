import "./addon-scope.css";
import { packageAddons } from "../../utils/packageScope";

export default function AddonScope({ pkg }) {
  const { common, others, included } = packageAddons(pkg);
  const names = items => items.map(item => item.name).join(", ");
  return (
    <div className="addon-scope">
      <strong>Disesuaikan dengan paket {pkg.shortName}</strong>
      <p>{common.length} layanan tambahan paling cocok untuk paket ini. Semuanya opsional. Anda hanya membayar yang dicentang.</p>
      <dl>
        {included.length > 0 && <div><dt>Sudah termasuk di paket, tanpa biaya lagi</dt><dd>{names(included)}</dd></div>}
        {others.length > 0 && <div><dt>Di luar kebutuhan umum paket ini, tetap bisa dipilih</dt><dd>{names(others)}</dd></div>}
      </dl>
    </div>
  );
}
