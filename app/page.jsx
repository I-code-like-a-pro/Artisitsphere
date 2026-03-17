import Hero from "../components/Hero";
import Section from "../components/Section";
import AlbumCard from "../components/AlbumCard";
import { albums } from "../data/music";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section
        title="Featured Collections"
        subtitle="A prototype library showcasing how albums and tracks will be organized for global access."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {albums.slice(0, 3).map((a) => (
            <AlbumCard key={a.slug} album={a} />
          ))}
        </div>

        <hr className="hr" />

        <div className="badge">
          This demo is to illustrate design direction and user experience.
        </div>
      </Section>
    </>
  );
}
