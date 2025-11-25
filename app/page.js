// app/page.js
import Hero from "../components/Hero";

export const metadata = {
  title: "KULTURE",
  description: "KULTURE - Find your peace",
};

export default function Page() {
  return (
    <>
      <Hero />
      <main style={{ padding: "36px 20px 120px 20px" }}>
        {/* page content */}
      </main>
    </>
  );
}
