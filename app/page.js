import NewsSlider from "@/app/components/newsSlider/newsSlider";
import CategoryCards from "@/app/components/CategoryCards";
import styles from "./page.module.css";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const apiKey = process.env.NEXT_PUBLIC_API_KEY;

async function getData() {
  const res = await fetch(
    `${baseUrl}top-headlines?category=general&pageSize=11&country=us&apiKey=${apiKey}`,
    {
      next: { revalidate: 60 },
    }
  );
  return res.json();
}

export default async function Home() {
  const data = await getData();
  const topHeadlines = data.articles || [];

  return (
    <div className={styles.wrapper}>
      <section className={styles.heroSection}>
        <h1 className={styles.heroTitle}>Welcome to BlipNews</h1>
        <p className={styles.heroParagraph}>
          Dive into the latest headlines and stay informed with real-time
          updates from across the globe. NewsSphere brings you curated top
          stories and categorized insights to keep you in the loop with what
          matters most — from business and technology to health and
          entertainment.
        </p>
      </section>

      <NewsSlider articles={topHeadlines} />

      <div className={styles.sectionDivider}>
        <h2 className={styles.heading}>News Categories</h2>
      </div>

      <CategoryCards />
    </div>
  );
}
