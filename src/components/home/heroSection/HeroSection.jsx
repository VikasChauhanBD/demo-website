import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./HeroSection.css";

const videoId = "06debqbh2qI";

export default function HeroSection() {
  const videoDialog = useRef(null);
  const [videoOpen, setVideoOpen] = useState(false);

  function openVideo() {
    videoDialog.current.showModal();
    setVideoOpen(true);
  }

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-layout">
        <div className="home-hero-copy">
          <p className="home-hero-eyebrow">Orthopedic surgeon · Educator</p>
          <h1 id="home-hero-title">Dr. Apurv<br />Mehra</h1>
          <p className="home-hero-bio">
            MBBS, MS, DNB (Orthopedics)
            <br />
            Robotic joint replacement surgeon, orthopedic educator and author.
            Founder of Vidya Jeevan Orthopedics Centre.
          </p>
          <Link className="home-hero-approach" to="/about#specialities">
            Discover my approach
          </Link>
        </div>

        <div className="home-hero-panel" aria-hidden="true" />
        <img
          className="home-hero-portrait"
          src="/images/hero/dr-apurv-mehra.png"
          alt="Dr. Apurv Mehra"
          width="600"
          height="600"
          fetchPriority="high"
        />

        <div className="home-hero-join" aria-hidden="true" />
        <div className="home-hero-video">
          <img src="/images/hero/video-preview.jpg" alt="" width="480" height="360" />
          <button className="home-hero-play" type="button" onClick={openVideo} aria-haspopup="dialog">
            <span className="home-hero-play-icon" aria-hidden="true" />
            Watch video
          </button>
        </div>
      </div>

      <dialog
        className="home-hero-dialog"
        ref={videoDialog}
        aria-label="Dr. Apurv Mehra introduction video"
        onClose={() => setVideoOpen(false)}
      >
        <form method="dialog">
          <button type="submit" autoFocus>Close video</button>
        </form>
        {videoOpen && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title="Dr. Apurv Mehra introduction"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
        <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noreferrer">
          Watch on YouTube
        </a>
      </dialog>
    </section>
  );
}
