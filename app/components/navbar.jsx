"use client";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  const routes = [
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blogs" },
    { name: "About", path: "/about" },
    { name: "Contact us", path: "/contactus" },
  ];

  return (
    <AppBar
      position="static"
      sx={{ bgcolor: "rgb(255, 240, 245)", zIndex: 999 }}
    >
      <Toolbar>
        <Typography
          variant="h5"
          component="div"
          sx={{
            flexGrow: 1,
            color: "rgb(255, 105, 180)",
            fontWeight: "bold",
          }}
        >
          BlipNews
        </Typography>

        {routes.map((route) => (
          <Box sx={{ mx: 1 }} key={route.name}>
            <Button
              key={route.path}
              color="inherit"
              component={Link}
              href={route.path}
              sx={{
                transform: pathname === route.path ? "scale(1.2)" : "scale(1)",
                fontWeight: pathname === route.path ? "600" : "normal",
                color: pathname === route.path ? "rgb(255, 105, 180)" : "#000",
              }}
            >
              {route.name}
            </Button>
          </Box>
        ))}
      </Toolbar>
    </AppBar>
  );
}
