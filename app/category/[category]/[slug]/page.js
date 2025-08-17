"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Box, Container } from "@mui/material";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const apiKey = process.env.NEXT_PUBLIC_API_KEY;

export default function ArticleDetail() {
  const { category, slug } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch(
      `${baseUrl}top-headlines?category=${category}&country=us&apiKey=${apiKey}`
    )
      .then((res) => res.json())
      .then((data) => {
        const decodedSlug = decodeURIComponent(slug);
        const match = data.articles.find((a) => a.title === decodedSlug);
        setArticle(match);
      });
  }, [category, slug]);

  if (!article) return <p>Loading...</p>;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Card
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          width: { xs: "100%", md: 1300 },
          minHeight: 500,
          boxShadow: 5,
          borderRadius: 4,
        }}
      >
        {article.urlToImage && (
          <Box sx={{ flex: 1, minWidth: 650, maxWidth: 750 }}>
            <Image
              src={article.urlToImage}
              alt={article.title}
              width={750}
              height={500}
              unoptimized
              style={{
                objectFit: "cover",
                width: "100%",
                height: "100%",
              }}
              priority
            />
          </Box>
        )}

        <CardContent sx={{ flex: 2, p: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            {article.title}
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            {article.content || article.description || "No content available."}
          </Typography>
          <Link
            href={article.url}
            target="_blank"
            style={{ textDecoration: "none", color: "#1976d2" }}
          >
            <Typography variant="body1" fontWeight="bold">
              🔗 Read full article →
            </Typography>
          </Link>
        </CardContent>
      </Card>
    </Box>
  );
}
