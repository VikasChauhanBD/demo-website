import { RevealHeading } from "../shared/AboutSection";
import "../ventures/AboutVentures.css";
import "./AboutBooks.css";

const BOOKS = [
  {
    isbn: "9789354657351",
    title: "Orthopedics Quick Review (OPQR)",
    description:
      "An orthopedics revision guide for postgraduate medical entrance exams.",
    cover:
      "https://www.aibh.in/backend/images/products/cover-9789354657351.jpg",
  },
  {
    isbn: "9789352705849",
    title: "MOM – Mehra’s Orthopedics for MCI",
    description:
      "An orthopedics study guide for foreign medical graduates, with diagrams, flowcharts, and review questions.",
    cover:
      "https://www.aibh.in/backend/images/products/cover-9789354657351.jpg",
  },
  {
    isbn: "9789352705849",
    title: "MOM – Mehra’s Orthopedics for MCI",
    description:
      "An orthopedics study guide for foreign medical graduates, with diagrams, flowcharts, and review questions.",
    cover:
      "https://www.aibh.in/backend/images/products/cover-9789354657351.jpg",
  },
];

export function AboutBooks() {
  return (
    <section
      className="about-ventures about-books"
      aria-labelledby="about-books-heading"
    >
      <div className="about-container">
        <RevealHeading
          id="about-books-heading"
          className="display about-section-heading about-ventures__heading"
          lines={["Books by Dr. Apurv Mehra"]}
        />
      </div>
      {BOOKS.map(({ isbn, title, description, cover }) => (
        <article className="about-ventures__row" key={isbn}>
          <div className="about-books__artwork" aria-hidden="true">
            {cover ? (
              <img src={cover} alt="" loading="lazy" decoding="async" />
            ) : (
              <span className="about-books__title-art">{title}</span>
            )}
          </div>
          <div className="about-ventures__content">
            <p className="label about-ventures__category">
              Jaypee Brothers Medical Publishers
            </p>
            <h3 className="display about-ventures__title">{title}</h3>
            <p className="about-ventures__description">{description}</p>
            <a
              className="about-ventures__link"
              href={`https://asset.ejaypee.com/sample-chapters/${isbn}.pdf`}
              aria-label={`Preview ${title} (PDF)`}
            >
              Preview book (PDF)
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
