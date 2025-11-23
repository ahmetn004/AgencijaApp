import { AppBar, Toolbar, Stack, Typography } from "@mui/material";

const accentBlue = "#1B5F9E";
const darkBlue = "#0A3D62";

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function NavBar() {
  return (
    <AppBar
      position="sticky"
      elevation={2}
      sx={{
        backgroundColor: "white",
        color: accentBlue,
        width: "100%",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", px: 3 }}>
        
        {/* BRAND */}
        <Typography
          variant="h5"
          sx={{
            cursor: "pointer",
            fontWeight: 700,
            color: darkBlue,
          }}
          onClick={() => scrollToSection("home")}
        >
          Sjenice Tours
        </Typography>

        {/* NAV ITEMS */}
        <Stack direction="row" spacing={3}>
          {["home", "tours", "about", "gallery", "reviews", "contact"].map(
            (item) => (
              <Typography
                key={item}
                sx={{
                  cursor: "pointer",
                  textTransform: "capitalize",
                  fontWeight: 500,
                  color: accentBlue,
                  "&:hover": { color: darkBlue },
                }}
                onClick={() => scrollToSection(item)}
              >
                {item}
              </Typography>
            )
          )}
        </Stack>

      </Toolbar>
    </AppBar>
  );
}
