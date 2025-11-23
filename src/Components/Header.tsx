import { Box, Typography, Stack } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const darkBlue = "#0A3D62";
//nesto
export default function Header() {
  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: darkBlue,
        color: "white",
        py: { xs: 1.5, md: 2 }, // smaller padding top & bottom
      }}
    >
      <Box
        sx={{
          width: "100%",
          mx: "auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap", // allow wrapping on smaller screens
          alignItems: "center",
        }}
      >
        {/* Left: Phone + Email */}
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: { xs: 1, md: 0 } }}>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <PhoneIcon fontSize="small" />
            <Typography variant="body2">+381 20 123 456</Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <EmailIcon fontSize="small" />
            <Typography variant="body2">info@sjenicalake.tours</Typography>
          </Stack>
        </Stack>

        {/* Right: Location */}
        <Stack direction="row" spacing={0.5} alignItems="center">
          <LocationOnIcon fontSize="small" />
          <Typography variant="body2">Sjenica, Serbia</Typography>
        </Stack>
      </Box>
    </Box>
  );
}
