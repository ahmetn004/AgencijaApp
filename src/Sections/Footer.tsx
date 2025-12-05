import { Box, Typography, Stack, IconButton, Divider } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const darkBlue = "#0A3D62";

export default function Footer() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: darkBlue,
        color: "white",
        pt: 8, // padding top to move text lower
        pb: 4,
        
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: { xs: 6, md: 0 },
        }}
      >
        {/* Left Column */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
            Sjenica Lake Tours
          </Typography>
          <Typography variant="body2" sx={{ mb: 4, color: "white", lineHeight: 1.6 }}>
            Your gateway to discovering the pristine beauty of Sjenica Lake. We offer authentic,
            sustainable tourism experiences that showcase the natural wonders and rich culture of our
            region.
          </Typography>
          <Stack direction="row" spacing={1}>
            <IconButton
              sx={{
                backgroundColor: "white",
                color: darkBlue,
                "&:hover": { backgroundColor: "#f0f0f0" },
              }}
            >
              <FacebookIcon />
            </IconButton>
            <IconButton
              sx={{
                backgroundColor: "white",
                color: darkBlue,
                "&:hover": { backgroundColor: "#f0f0f0" },
              }}
            >
              <InstagramIcon />
            </IconButton>
          </Stack>
        </Box>

        {/* Middle Column */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
            Quick Links
          </Typography>
          <Stack spacing={2}>
            {["home", "tours", "about", "gallery", "reviews"].map((link) => (
              <Typography
                key={link}
                sx={{ cursor: "pointer", color: "white", "&:hover": { color: "#a8c6ff" } }}
                onClick={() => scrollToSection(link)}
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </Typography>
            ))}
          </Stack>
        </Box>

        {/* Right Column */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
            Contact Info
          </Typography>

          <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ mb: 2 }}>
            <LocationOnIcon />
            <Typography variant="body2">
              Trg Oslobođenja 15<br />
              36310 Sjenica, Serbia
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
            <PhoneIcon />
            <Typography variant="body2">+381 20 123 456</Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <EmailIcon />
            <Typography variant="body2">info@sjenicalake.tours</Typography>
          </Stack>
        </Box>
      </Box>

      {/* Bottom Separator */}
      <Divider sx={{ borderColor: "rgba(255,255,255,0.4)", my: 4 }} />

      {/* Bottom Copyright */}
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Typography variant="body2">
          © 2026 Sjenica Lake Tours. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
