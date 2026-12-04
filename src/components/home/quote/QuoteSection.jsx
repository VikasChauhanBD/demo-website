import { useRef, useState } from "react";
import "./QuoteSection.css";

const quoteSource =
  "https://www.cerebellumacademy.com/life-is-bigger-than-your-exam-result-a-message-by-dr-apurv-mehra/";
const quote = "“Life is much bigger. Life shapes you into something greater.”";
const marqueeText = "See Dr. Mehra in Action!";
const videoId = "06debqbh2qI";

export default function QuoteSection() {
  const videoDialog = useRef(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  function openVideo() {
    videoDialog.current.showModal();
    setVideoOpen(true);
  }

  return (
    <section className="home-quote" id="quote" aria-label="Quote and video from Dr. Apurv Mehra">
      <figure className="home-quote-figure" data-paused={paused || videoOpen}>
        <div className="home-quote-marquee" aria-hidden="true">
          {[0, 1].map((track) => (
            <div className="home-quote-track" key={track}>
              <span>{marqueeText}</span>
              <span>{marqueeText}</span>
            </div>
          ))}
        </div>
        <div className="portfolio-shell home-quote-preview-shell">
          <button className="home-quote-preview" data-cursor="video" type="button" aria-label="Watch Dr. Apurv Mehra" aria-haspopup="dialog" onClick={openVideo}>
            <img src="/images/portfolio/odd.jpg" alt="" loading="lazy" />
            <span className="home-quote-play" aria-hidden="true" />
            <span className="home-quote-preview-corner" aria-hidden="true" />
          </button>
        </div>
        <blockquote className="home-quote-text" cite={quoteSource}>
          <p>{quote}</p>
        </blockquote>
        <figcaption>
          <a href={quoteSource}>Dr. Apurv Mehra</a>
          <button type="button" onClick={() => setPaused((value) => !value)}>
            {paused ? "Resume scrolling" : "Pause scrolling"}
          </button>
        </figcaption>
      </figure>

      <dialog
        className="home-quote-dialog"
        ref={videoDialog}
        aria-label="Dr. Apurv Mehra video"
        onClose={() => setVideoOpen(false)}
      >
        <form method="dialog">
          <button type="submit" autoFocus>
            Close video
          </button>
        </form>
        {videoOpen && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title="Dr. Apurv Mehra introduction"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noreferrer"
        >
          Watch on YouTube
        </a>
      </dialog>
    </section>
  );
}
