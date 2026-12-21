import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "../atoms/StudioIcons";
import { TESTIMONIALS } from "../../data/catalogData";

const categories = [...new Set(TESTIMONIALS.map(review => review.tag))];

export default function TestimonialsSection() {
  const [category, setCategory] = useState("");
  const [index, setIndex] = useState(0);
  const reviews = TESTIMONIALS.filter(review => !category || category === review.tag);
  const review = reviews[index];

  return (
    <section id="testimoni" className="studio-band client-stories">
      <div className="container split-band">
        <div>
          <h2>Cerita dari<br/> klien kami</h2>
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
              {index + 1} / {reviews.length}
              <button aria-label="Testimoni berikutnya" onClick={() => setIndex((index + 1) % reviews.length)}><ArrowRight/></button>
            </div>
          )}
        </div>
        <figure aria-live="polite">
          <div aria-label={review.rating + " dari 5 bintang"} role="img">
            {Array.from({length: review.rating}, (_, i) => <Star key={i} size={18} fill="currentColor"/>)}
          </div>
          <blockquote>“{review.quote}”</blockquote>
          <figcaption><strong>{review.name}</strong>{review.role} · {review.organization}<br/>{review.packageUsed}</figcaption>
        </figure>
      </div>
    </section>
  );
}
