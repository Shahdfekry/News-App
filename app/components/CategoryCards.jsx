import { Box, Card, Typography, Button, IconButton } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const categories = [
  { src: "/categories/business.webp", key: "business", label: "Business" },
  {
    src: "/categories/entertainment.jpg",
    key: "entertainment",
    label: "Entertainment",
  },
  { src: "/categories/health.jpg", key: "health", label: "Health" },
  { src: "/categories/science.jpg", key: "science", label: "Science" },
  { src: "/categories/sports.jpg", key: "sports", label: "Sports" },
  { src: "/categories/technology.jpg", key: "technology", label: "Technology" },
];

export default function CategoryCards() {
  return (
    <Box sx={{ px: 2, py: 4 }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
          justifyContent: "center",
        }}
      >
        {categories.map((cat) => (
          <Card
            key={cat.key}
            sx={{
              flex: "1 1 calc(33.333% - 24px)",
              maxWidth: "calc(33.333% - 24px)",
              minWidth: 300,
              height: 250,
              borderRadius: 3,
              overflow: "hidden",
              position: "relative",
            }}
            component={Link}
            href={`/category/${cat.key}`}
          >
            <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
              <Image
                src={cat.src}
                alt={cat.label}
                fill
                style={{ objectFit: "cover" }}
              />
            </Box>
            <Box
              sx={{
                position: "absolute",
                top: 20,
                right: 20,
                width: 200,
                height: 50,
                bgcolor: "rgba(255, 240, 245, 0.8)",
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#000",
                p: 2,
              }}
            >
              <Typography variant="h6">{cat.label}</Typography>
            </Box>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
