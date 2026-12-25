"use client";

import { useEffect, useState } from "react";

const reviews = [
  { name: "Zuhra Noreen", initials: "ZN", relationship: "University connection", quote: "I had a great experience knowing Maida. She is a kind, supportive, and hardworking person with a positive attitude. She is dedicated to her work, communicates well, and always maintains a professional approach.\n\nI truly appreciate her helpful nature and the way she carries herself professionally. She has a strong passion for learning and growing in her field.\n\nI wish her continued success in her career. I would definitely recommend her to anyone looking for a dedicated and positive professional.", date: "November 2026" },
  { name: "Zoya Khalid", initials: "ZK", relationship: "Classmate and project member", quote: "I am happy to recommend Maida Kosser. She was my class fellow and project member at GIFT University and is an exceptionally talented and hardworking individual. She is very passionate about her work, has great teamwork skills, and always delivers her best. I am confident she will be a valuable addition to any team and organization.", date: "October 2026" },
  { name: "Anika Shahid", initials: "AS", relationship: "Project teammate", quote: "I had the pleasure of collaborating with Maida throughout our degree on various software projects and academic work. She has a good blend of technical and documentation skills, with hands-on involvement in development as well as project documentation and organization. She is detail-oriented, responsible, and committed to maintaining quality in her work. Her ability to manage both technical and documentation responsibilities made her a valuable team member, and I would gladly recommend her for professional opportunities in software development.", date: "October 2026" },
  { name: "Moazam Attiq", initials: "MA", relationship: "Project teammate and classmate", quote: "I had the opportunity to study and collaborate with Maida Kosser during our Software Engineering program. She consistently demonstrated strong analytical skills and a solid understanding of core concepts.\n\nShe is hardworking, detail-oriented, and always approaches tasks with professionalism and dedication. Her ability to work in a team and adapt to new challenges makes her a valuable asset to any organization.\n\nI confidently recommend her for opportunities in her field and wish her continued success in her career.", date: "February 2026" },
];

export function RecommendationAlbum() {
  const [ordered, setOrdered] = useState(() => [reviews[0], reviews[1], reviews[3], reviews[2]]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const shuffled = [...reviews];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      const moazam = shuffled.findIndex((review) => review.name === "Moazam Attiq");
      if (moazam === 0 || moazam === shuffled.length - 1) {
        [shuffled[moazam], shuffled[1]] = [shuffled[1], shuffled[moazam]];
      }
      setOrdered(shuffled);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const review = ordered[active];
  const previous = ordered[(active - 1 + ordered.length) % ordered.length];
  const next = ordered[(active + 1) % ordered.length];
  const change = (step: number) => setActive((value) => (value + step + ordered.length) % ordered.length);
  return <section className="album-section" id="recommendations" aria-labelledby="album-heading">
    <div className="album-heading"><div><p className="kicker">NOTES FROM PEOPLE I’VE WORKED WITH</p><h2 id="album-heading">A little album of <em>kind words.</em></h2><p>Recommendations shared by my classmates and collaborators on LinkedIn.</p></div><div className="album-controls"><button type="button" onClick={() => change(-1)} aria-label="Previous recommendation">←</button><span aria-live="polite">0{active + 1} / 0{ordered.length}</span><button type="button" onClick={() => change(1)} aria-label="Next recommendation">→</button></div></div>
    <div className="album-carousel" aria-label="LinkedIn recommendations">
      <button type="button" className="album-peek album-peek-prev" onClick={() => change(-1)} aria-label={`Show previous recommendation by ${previous.name}`}><span className="album-avatar" aria-hidden="true">{previous.initials}</span><b>{previous.name}</b><span>{previous.quote}</span></button>
      <article className="album-card" aria-live="polite" key={review.name}><div className="album-top"><span className="album-avatar" aria-hidden="true">{review.initials}</span><div><h3>{review.name}</h3><p>{review.relationship} · {review.date}</p></div><span className="album-quote-mark" aria-hidden="true">“</span></div><blockquote>“{review.quote}”</blockquote><a href="https://www.linkedin.com/in/maida-kosser/details/recommendations/">Read on LinkedIn ↗</a></article>
      <button type="button" className="album-peek album-peek-next" onClick={() => change(1)} aria-label={`Show next recommendation by ${next.name}`}><span className="album-avatar" aria-hidden="true">{next.initials}</span><b>{next.name}</b><span>{next.quote}</span></button>
    </div>
  </section>;
}
