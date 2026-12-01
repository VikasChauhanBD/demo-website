import "./QuoteSection.css";

const quoteSource =
  "https://www.cerebellumacademy.com/life-is-bigger-than-your-exam-result-a-message-by-dr-apurv-mehra/";

export default function QuoteSection() {
  return (
    <section className="home-quote" id="quote" aria-labelledby="quote-title">
      <h2 className="home-quote-label" id="quote-title">His Quote</h2>
      <figure className="home-quote-figure portfolio-reveal">
        <blockquote cite={quoteSource}>
          <p>“Life is much bigger. Life shapes you into something greater.”</p>
        </blockquote>
        <figcaption>
          <a href={quoteSource}>Dr. Apurv Mehra</a>
        </figcaption>
      </figure>
    </section>
  );
}
