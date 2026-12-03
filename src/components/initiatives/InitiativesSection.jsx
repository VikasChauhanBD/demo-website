import { conceptualOrthopedicsWebsite } from "../../data/projects";

export default function InitiativesSection() {
  return (
    <section id="initiatives" aria-labelledby="initiatives-title">
      <header>
        <h2 id="initiatives-title">His Initiatives</h2>
      </header>

      <article id="odd">
        <h3>ODD</h3>
        <h4>Journey of ODD</h4>
        <p>Dr. Mehra began Ortho Dhoom Dhadaka with a lecture at Delhi’s FICCI Auditorium in 2014. The independent orthopedics teaching programme went on to reach medical students in cities across India.</p>
        <h4>Conclusion of ODD</h4>
        <h4>Reviews</h4>
      </article>

      <article id="vj-experience-centre">
        <h3>Vidya Jeevan Experience Centre</h3>
        <h4>His Vision</h4>
        <h4>Mr. Arun Mehra</h4>
        <a href="https://vidyajeevan.com/">Visit the Vidya Jeevan Experience Centre</a>
      </article>

      <article id="econceptual">
        <h3>eConceptual</h3>
        <h4>Apps</h4>
        <h4>His Vision</h4>
        <a href={conceptualOrthopedicsWebsite}>Explore Conceptual Orthopedics</a>
      </article>

      <article id="corebtr">
        <h3>CoreBTR</h3>
        <h4>About CoreBTR with Dr. Zainab and Dr. Ravi</h4>
        <h4>His Vision</h4>
        <a href="https://corebtr.com/">Visit CoreBTR</a>
      </article>

      <article id="pharmabygrg">
        <h3>PharmabyGRG</h3>
        <h4>About PharmabyGRG</h4>
        <a href="https://pharmacologybydrgrg.com/">Visit Pharma by GRG</a>
      </article>
    </section>
  );
}
