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
    link: "https://asset.ejaypee.com/sample-chapters/9789354657351.pdf",
    linkLabel: "Preview book (PDF)",
  },
  {
    isbn: "9789352705849",
    title: "MOM – Mehra’s Orthopedics for MCI",
    description:
      "An orthopedics study guide for foreign medical graduates, with diagrams, flowcharts, and review questions.",
    cover:
      "https://cdn.dribbble.com/userupload/49893726/file/affe65df5ad05a656be06d1819a7b583.jpg",
    link: "https://asset.ejaypee.com/sample-chapters/9789352705849.pdf",
    linkLabel: "Preview book (PDF)",
  },
  {
    isbn: "9789389776812",
    title: "Review Of Pediatrics & Neonatology",
    description:
      "Most latest MCQs included: Over 3000 MCQs comprising updated NBE-pattern questions up to January 2020, AIIMS up to November 2019, PGI & JIPMER up to December 2019 have been included and have been arranged chronologically to make the students familiar with the current trend.",
    cover:
      "https://cdn.dribbble.com/userupload/49893728/file/69124fba4b17017f0b9ac09622e6346c.jpg",
    link: "https://books.google.com/books/about/Review_of_Pediatrics_Neonatology.html?id=kOmzzQEACAAJ",
    linkLabel: "View book details",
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
      {BOOKS.map(({ isbn, title, description, cover, link, linkLabel }) => (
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
              href={link}
              aria-label={`${linkLabel}: ${title}`}
            >
              {linkLabel}
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
