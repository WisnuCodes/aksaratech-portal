import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "../components/atoms/StudioIcons";
import { ARTICLES, formatArticleDate } from "../data/articles";
import { glide } from "../utils/motion";
import ServiceGuide from "./ServiceGuide";
import "./articles.css";

function ArticlesArtwork() {
  return (
    <svg className="flow-art" viewBox="0 0 340 196" fill="none" aria-hidden="true">
      <pattern id="article-dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.2" fill="#abcaff"/>
      </pattern>
      <rect width="340" height="196" fill="url(#article-dots)"/>
      <g transform="rotate(6 196 100)">
        <rect x="128" y="26" width="150" height="150" rx="14" fill="#12397d"/>
        <rect x="122" y="18" width="150" height="150" rx="14" fill="#fcfdff" stroke="#c7daff" strokeWidth="3"/>
        <rect x="140" y="38" width="114" height="44" rx="8" fill="#1655e6"/>
        <path d="M152 72l22-20 16 13 12-8 22 15" stroke="#91bbff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="236" cy="52" r="6" fill="#ffc82f"/>
        <path d="M140 100h96M140 116h114M140 132h80M140 148h104" stroke="#c7daff" strokeWidth="6" strokeLinecap="round"/>
        <path d="M140 100h54" stroke="#123574" strokeWidth="6" strokeLinecap="round"/>
      </g>
      <g transform="rotate(-10 94 104)">
        <rect x="42" y="56" width="104" height="96" rx="12" fill="#e9f3ff" stroke="#123473" strokeWidth="6"/>
        <path d="M60 80h50M60 96h68M60 112h42" stroke="#4980f6" strokeWidth="5" strokeLinecap="round"/>
        <path d="M116 52h18v34l-9-7-9 7z" fill="#ffc532"/>
      </g>
      <path d="M30 40h18m-9-9v18M290 166h18m-9-9v18" stroke="#1655e6" strokeWidth="3"/>
    </svg>
  );
}

export function ArticleCard({ article, reveal = true }) {
  return (
    <li className={reveal ? "article-card reveal-item" : "article-card"}>
      <small>{article.category}</small>
      <h3><Link to={"/artikel/" + article.slug}>{article.title}</Link></h3>
      <p>{article.description}</p>
      <span className="article-meta">
        <time dateTime={article.date}>{formatArticleDate(article.date)}</time> · {article.minutes} menit baca
        <ArrowUpRight size={18}/>
      </span>
    </li>
  );
}

const categories = ["Semua", ...new Set(ARTICLES.map(article => article.category))];

export default function ArticlesPage() {
  const list = useRef(null);
  // Cards enter one by one on the first view; after that, the filter moves them instead.
  const [category, setCategory] = useState(null);
  const shown = ARTICLES.filter(article => !category || category === "Semua" || article.category === category);
  return (
    <ServiceGuide breadcrumb="Artikel" title={<>Artikel dan <span>tips</span></>}
      intro={<>Panduan singkat untuk menyusun anggaran, memilih jenis website, dan menyiapkan proyek sebelum <Link to="/pesan">mengisi brief</Link>.</>}
      artwork={<ArticlesArtwork/>}>
      <section className="container article-index" aria-labelledby="daftar-artikel">
        <div className="article-heading">
          <h2 id="daftar-artikel">Semua artikel</h2>
          <span role="status">{shown.length} artikel</span>
        </div>
        <div className="studio-filter" role="group" aria-label="Kategori artikel">
          {categories.map(name => <button key={name} type="button" aria-pressed={name === (category ?? "Semua")}
            onClick={() => glide(list.current, () => setCategory(name))}>{name}</button>)}
        </div>
        <ul className="article-grid" ref={list}>
          {shown.map(article => <ArticleCard key={article.slug} article={article} reveal={!category}/>)}
        </ul>
      </section>
    </ServiceGuide>
  );
}
