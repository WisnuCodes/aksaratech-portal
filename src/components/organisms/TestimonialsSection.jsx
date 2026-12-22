import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "../atoms/StudioIcons";
import { TESTIMONIALS, REVIEW_PREVIEWS } from "../../data/catalogData";

const preview = !TESTIMONIALS.length;
const stories = preview ? REVIEW_PREVIEWS : TESTIMONIALS;
const categories = [...new Set(stories.map(review => review.tag))];

function Monogram({ name }) {
  const initials = name.split(",")[0].trim().split(/\s+/).slice(0,2).map(word => word[0]).join("");
  return (
    <svg className="story-avatar" viewBox="0 0 56 56" aria-hidden="true">
      <circle cx="28" cy="28" r="27" fill="#e7f0ff"/>
      <path d="M7 44A27 27 0 0 0 49 44Q28 36 7 44" fill="#aacbff"/>
      <text x="28" y="34" textAnchor="middle" fill="#1245bc" fontWeight="740" fontSize="19">{initials}</text>
      <circle cx="48" cy="10" r="6" fill="#ffcd35" stroke="#102650" strokeWidth="3"/>
    </svg>
  );
}

export default function TestimonialsSection() {
  const [category, setCategory] = useState("");
  const [index, setIndex] = useState(0);
  const reviews = stories.filter(review => !category || category === review.tag);
  const review = reviews[index];
  if (!review) return null;

  return (
    <section id="testimoni" className="studio-band client-stories">
      <div className="container split-band">
        <div>
          <h2>{preview ? "Pratinjau testimoni" : "Cerita dari klien kami"}</h2>
          {preview && <p>Data belum terverifikasi. Hanya tampil dalam mode pengembangan.</p>}
          <select aria-label="Kategori testimoni" value={category} onChange={event => {
            setCategory(event.target.value);
            setIndex(0);
          }}>
            <option value="">Semua kategori</option>
            {categories.map(tag => <option key={tag}>{tag}</option>)}
          </select>
          {reviews.length > 1 && (
            <div className="story-controls">
              <button aria-label="Testimoni sebelumnya" onClick={() => setIndex((index + reviews.length - 1) % reviews.length)}><ArrowLeft/></button>
              <span>{index+1} / {reviews.length}</span>
              <div className="story-meter" aria-hidden="true">
                <span style={{transform:"scaleX("+(index+1)/reviews.length+")"}}/>
              </div>
              <button aria-label="Testimoni berikutnya" onClick={() => setIndex((index + 1) % reviews.length)}><ArrowRight/></button>
            </div>
          )}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <figure key={review.id}>
            <div className="story-header">
              <svg width="48" height="36" viewBox="0 0 48 36" aria-hidden="true">
                {[1,26].map(x=><path key={x} transform={"translate("+x+" 0)"} fill="#76aaff" d="M19 1C7 4 0 14 0 26q0 9 10 9a10 10 0 0 0 0-20q2-5 11-8Z"/>)}
              </svg>
              <div aria-label={review.rating + " dari 5 bintang"} role="img">
                {Array.from({length: review.rating}, (_, i) => <Star key={i} size={18} fill="currentColor"/>)}
              </div>
            </div>
            <blockquote>{review.quote}</blockquote>
            <figcaption>
              <Monogram name={review.name}/>
              <div><strong>{review.name}</strong>{review.role} · {review.organization}</div>
            </figcaption>
            <p className="story-project"><span>{review.tag}</span>{review.packageUsed}</p>
          </figure>
        </div>
      </div>
    </section>
  );
}
