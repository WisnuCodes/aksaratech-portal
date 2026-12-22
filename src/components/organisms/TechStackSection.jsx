import { Link } from "react-router-dom";
import { ArrowUpRight } from "../atoms/StudioIcons";
// Local SVGs from Simple Icons 14.15.0 (https://simpleicons.org).
import react from "../../assets/technology/react.svg";
import vue from "../../assets/technology/vuedotjs.svg";
import laravel from "../../assets/technology/laravel.svg";
import php from "../../assets/technology/php.svg";
import node from "../../assets/technology/nodedotjs.svg";
import mysql from "../../assets/technology/mysql.svg";
import next from "../../assets/technology/nextdotjs.svg";
import typescript from "../../assets/technology/typescript.svg";
import rust from "../../assets/technology/rust.svg";
import mongodb from "../../assets/technology/mongodb.svg";
import postgresql from "../../assets/technology/postgresql.svg";
import git from "../../assets/technology/git.svg";

const logos = [
  ["React", react],
  ["Next.js", next],
  ["Vue.js", vue],
  ["TypeScript", typescript],
  ["Node.js", node],
  ["Rust", rust],
  ["Laravel", laravel],
  ["PHP", php],
  ["MySQL", mysql],
  ["PostgreSQL", postgresql],
  ["MongoDB", mongodb],
  ["Git", git]
];

export default function TechStackSection() {
  return (
    <section id="teknologi" className="studio-band technology-strip">
      <div className="container">
        <div className="band-heading">
          <h2>Teknologi <span>yang kami gunakan</span></h2>
          <Link to="/tentang#teknologi">Lihat detail teknologi <ArrowUpRight size={18}/></Link>
        </div>
        <ul>
          {logos.map(([name,src]) => (
            <li key={name}>
              <img src={src} width="40" height="40" alt=""/>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
