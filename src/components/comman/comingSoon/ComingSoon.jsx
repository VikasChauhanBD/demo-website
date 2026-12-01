export default function ComingSoon({ title }) {
  return (
    <section className="coming-soon-page" aria-labelledby="coming-soon-title">
      <title>{`${title} | Dr. Apurv Mehra`}</title>
      <p>{title}</p>
      <h1 id="coming-soon-title">Coming soon</h1>
    </section>
  );
}
