import { Link } from 'react-router-dom';

export default function Brand({ onNavigate }) {
  return (
    <Link to="/" className="site-brand" aria-label="Beranda Aksara Tech" onClick={onNavigate}>
      <img src="/brand-icon.webp" alt="" width="50" height="29"/>
      <span>AKSARA <b>TECH</b></span>
    </Link>
  );
}
