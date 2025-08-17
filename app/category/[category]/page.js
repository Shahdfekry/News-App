import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Grid,
} from "@mui/material";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const apiKey = process.env.NEXT_PUBLIC_API_KEY;

export function generateStaticParams() {
  return [
    { category: "business" },
    { category: "entertainment" },
    { category: "general" },
    { category: "health" },
    { category: "science" },
    { category: "sports" },
    { category: "technology" },
  ];
}

async function getData(category) {
  const res = await fetch(
    `${baseUrl}top-headlines?category=${category}&country=us&apiKey=${apiKey}`,
    {
      next: { revalidate: 60 },
    }
  );
  return res.json();
}

const Page = async ({ params }) => {
  const { category } = await params;
  const data = await getData(category);
  console.log(data.articles.map((a) => a.urlToImage));

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ textAlign: "center", mb: 6 }}>
        {category.toUpperCase()} ARTICLES
      </Typography>
      <Grid
        container
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 3,
        }}
      >
        {data.articles.map((article, i) => (
          <Box key={i}>
            <Card
              sx={{ display: "flex", flexDirection: "column", height: "100%" }}
            >
              <CardMedia>
                <Image
                  src={
                    article.urlToImage &&
                    article.urlToImage !== "null" &&
                    article.urlToImage.trim() !== ""
                      ? article.urlToImage
                      : "/placeholder-news.jpg"
                  }
                  alt={article.title}
                  width={400}
                  height={200}
                  unoptimized={true}
                  style={{
                    objectFit: "cover",
                    width: "100%",
                    height: "auto",
                  }}
                  priority
                />
              </CardMedia>

              <CardContent sx={{ flexGrow: 1 }}>
                <Link
                  href={`/category/${category}/${encodeURIComponent(
                    article.title
                  )}`}
                  style={{ textDecoration: "none" }}
                >
                  <Typography variant="h6" gutterBottom>
                    {article.title}
                  </Typography>
                </Link>
                <Typography variant="body2" color="text.secondary">
                  {article.description || "No description available."}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Grid>
    </Box>
  );
};

export default Page;
