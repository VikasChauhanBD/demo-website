import { Link } from "react-router-dom";
import Specialities from "../components/about/specialities/Specialities";
import "../components/about/AboutSection.css";

const chapters = [
  {
    period: "1998–2002",
    id: "journey-medical-school",
    label: "Medical school",
    title: "The foundations in Delhi",
    description: "Dr. Mehra studied medicine at Maulana Azad Medical College, University of Delhi. Looking back on his student years, he has spoken openly about missing out on an exam rank and how a conversation with his father helped him regroup.",
    image: "/images/about/mamc-campus.webp",
    alt: "The main building of Maulana Azad Medical College in Delhi",
    caption: "Maulana Azad Medical College, New Delhi",
    link: { url: "https://www.youtube.com/watch?v=PT_JIcgGCqo", label: "Hear him tell the story" },
  },
  {
    period: "2005–2009",
    id: "journey-orthopedic-training",
    label: "Orthopedic training",
    title: "Choosing orthopedics",
    description: "He pursued an MS in Orthopedics at University College of Medical Sciences and GTB Hospital, followed by a DNB in Orthopedics. During postgraduate training, he received the P.T. Rao Gold Medal for best postgraduate paper at IOACON in 2006.",
    image: "/images/about/max-portrait.jpg",
    alt: "Formal clinical portrait of Dr. Mehra in his Max Healthcare coat",
    caption: "Dr. Mehra’s Max Healthcare profile portrait",
    link: { url: "https://www.maxhealthcare.in/doctor/dr-apurv-mehra", label: "View his academic and clinical profile" },
  },
  {
    period: "Joint replacement",
    id: "journey-surgical-practice",
    label: "Surgical practice",
    title: "Getting more precise in theatre",
    description: "Fellowship training in computer-navigated joint replacement at Asklepios Orthopedic Hospital in Germany was part of his path into advanced joint surgery. His practice now includes robotic knee replacement and complex and revision joint replacement.",
    image: "/images/about/robotic-surgery.jpg",
    alt: "Robotic equipment in an orthopedic operating theatre",
    caption: "Robotic surgery imagery from Dr. Mehra’s practice website",
  },
  {
    period: "2014",
    id: "journey-medical-education",
    label: "Medical education",
    title: "Taking orthopedics to a wider classroom",
    description: "Ortho Dhoom Dhadaka began with a lecture at Delhi’s FICCI Auditorium. The independent teaching programme went on to bring Dr. Mehra’s orthopedics lectures to medical students in cities across India.",
    image: "/images/portfolio/odd.jpg",
    alt: "Dr. Mehra addressing a lecture hall filled with medical students",
    caption: "Dr. Mehra teaching orthopedics",
    link: { url: "https://asset.ejaypee.com/TOC-new/9789352703463.pdf#page=7", label: "Explore Ortho Dhoom Dhadaka" },
  },
  {
    period: "Books & talks",
    id: "journey-author-and-speaker",
    label: "Author and speaker",
    title: "Sharing what he learned",
    description: "His bestselling Orthopedics Quick Review brought his approach to postgraduate exam preparation into print. In talks to medical students, he also draws on his own experiences to speak about setbacks, discipline and finding perspective.",
    image: "/images/about/mehra-books.png",
    alt: "A selection of the medical books authored or co-authored by Dr. Mehra",
    caption: "Books from Dr. Mehra’s published catalogue",
  },
  {
    period: "Institutions",
    id: "journey-entrepreneurship",
    label: "Entrepreneurship",
    title: "Building places to learn",
    description: "Dr. Mehra founded eConceptual for medical residents and clinicians, co-founded Cerebellum Academy, and established the Vidya Jeevan Experience Centre in Greater Noida. The centre gives medical aspirants a setting for in-person teaching and focused study.",
    image: "/images/portfolio/experience-campus.jpg",
    alt: "Photograph from the Vidya Jeevan Experience Centre campus gallery",
    caption: "Vidya Jeevan Experience Centre",
    link: { url: "https://vidyajeevan.com/", label: "Explore the Experience Centre" },
  },
  {
    period: "Today",
    id: "journey-continuing-work",
    label: "Continuing work",
    title: "Care and teaching, side by side",
    description: "His work continues across Vidya Jeevan Orthopedics Centre and medical education. In practice, he guides patients through decisions about orthopedic treatment. In teaching, he helps residents and aspiring doctors connect the material they study with the decisions they make in clinic.",
    image: "/images/portfolio/mehra-office.webp",
    alt: "Dr. Mehra seated in his consulting room",
    caption: "At Vidya Jeevan Orthopedics Centre, Delhi",
  },
];

export default function AboutPage() {
  return (
    <div className="about-page" id="about">
      <title>About Dr. Apurv Mehra</title>
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-shell">
          <img
            className="about-hero-photo"
            src="/images/portfolio/mehra-office.webp"
            alt="Dr. Apurv Mehra in his consulting room"
            width="1600"
            height="1565"
            fetchPriority="high"
          />
          <div className="about-hero-content">
            <div className="about-hero-copy">
              <p className="portfolio-label">Dr. Apurv Mehra</p>
              <h1 id="about-title">Beyond Medicine.<br />Beyond Boundaries.</h1>
              <p>The journey of a doctor, educator, entrepreneur and visionary.</p>
              <Link className="portfolio-button" to="#journey">Discover His Journey</Link>
            </div>
            <Link className="about-hero-feature" to="#specialities">
              <img
                src="/images/about/robotic-surgery.jpg"
                alt=""
                width="1600"
                height="1200"
              />
              <span>Explore His Specialisations</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="about-journey" id="journey" aria-labelledby="about-journey-title">
        <div className="about-journey-opening">
          <div className="portfolio-shell">
            <header className="about-journey-heading portfolio-reveal">
              <p className="portfolio-label">His journey</p>
              <h2 className="portfolio-title" id="about-journey-title">From a Student to a Legend</h2>
              <p className="portfolio-intro">A journey driven by passion, perseverance and purpose.</p>
              <Link className="portfolio-button" to="#journey-chapters">Begin Journey</Link>
            </header>
          </div>
        </div>

        <ol className="portfolio-shell about-journey-scenes" id="journey-chapters">
          {chapters.map((chapter) => (
            <li className="about-journey-scene" id={chapter.id} key={chapter.id}>
              <article aria-labelledby={`${chapter.id}-title`}>
                <div className="about-scene-copy portfolio-reveal">
                  <p className="about-scene-period">{chapter.period}</p>
                  <p className="portfolio-label">{chapter.label}</p>
                  <h3 id={`${chapter.id}-title`}>{chapter.title}</h3>
                  <p>{chapter.description}</p>
                  {chapter.link && <a className="portfolio-text-link" href={chapter.link.url}>{chapter.link.label}</a>}
                </div>
                <figure className="about-scene-photo portfolio-reveal">
                  <img src={chapter.image} alt={chapter.alt} loading="lazy" />
                  <figcaption>{chapter.caption}</figcaption>
                </figure>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <Specialities />
    </div>
  );
}
