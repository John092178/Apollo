export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="placeholder-page" aria-label={title}>
      <h1>{title}</h1>
    </section>
  );
}
