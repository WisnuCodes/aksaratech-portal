import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight } from "../components/atoms/StudioIcons";
import { ARTICLES, formatArticleDate } from "../data/articles";
import { PACKAGES } from "../data/catalogData";
import { formatRupiah, formatWorkdays } from "../utils/displayFormat";
import ShareActions from "../components/molecules/ShareActions";
import ServiceGuide from "./ServiceGuide";
import { ArticleCard } from "./ArticlesPage";
import "./articles.css";

export default function ArticlePage({ article }) {
  const sections = article.body.map((block, index) => ({ ...block, id: "bagian-" + index })).filter(block => block.h);
  const related = PACKAGES.filter(pkg => article.packages.includes(pkg.id));
  const others = ARTICLES.filter(item => item.slug !== article.slug);

  return (
    <ServiceGuide
      breadcrumb={<><Link to="/artikel">Artikel</Link><ChevronRight size={16}/>{article.category}</>}
      title={article.title} intro={article.description}
      headerControl={<p className="article-meta">
        <time dateTime={article.date}>{formatArticleDate(article.date)}</time> · {article.minutes} menit baca
      </p>}>
      <div className="container article-layout">
        <article className="article-body">
          {article.body.map((block, index) => <section key={index} id={block.h ? "bagian-" + index : undefined}>
            {block.h && <h2>{block.h}</h2>}
            {block.p?.map(text => <p key={text}>{text}</p>)}
            {block.list && <ul>{block.list.map(text => <li key={text}>{text}</li>)}</ul>}
          </section>)}
          <ShareActions label="Bagikan artikel" text={article.title} path={"/artikel/" + article.slug}/>
        </article>
        <aside className="article-aside">
          <nav aria-labelledby="isi-artikel">
            <h2 id="isi-artikel">Isi artikel</h2>
            <ol>{sections.map(block => <li key={block.id}><a href={"#" + block.id}>{block.h}</a></li>)}</ol>
          </nav>
          <div className="article-packages">
            <h2>Paket terkait</h2>
            {related.map(pkg => <Link key={pkg.id} to={"/paket/" + pkg.id}>
              <strong>{pkg.shortName}</strong>
              <span>{formatRupiah(pkg.minPrice)} · {formatWorkdays(pkg.minDays, pkg.maxDays)}</span>
              <ArrowUpRight size={18}/>
            </Link>)}
            <Link data-action="secondary" to="/simulasi">Hitung biaya proyek</Link>
          </div>
        </aside>
      </div>
      {others.length > 0 && <section className="article-more" aria-labelledby="artikel-lain">
        <div className="container">
          <div className="article-heading">
            <h2 id="artikel-lain">Artikel lainnya</h2>
            <Link to="/artikel">Semua artikel <ArrowUpRight size={18}/></Link>
          </div>
          <ul className="article-grid">{others.map(item => <ArticleCard key={item.slug} article={item}/>)}</ul>
        </div>
      </section>}
    </ServiceGuide>
  );
}
