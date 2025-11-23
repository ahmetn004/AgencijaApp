import { Box, Grid, Typography, Paper, Stack } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";

import PublicIcon from "@mui/icons-material/Public";

const darkBlue = "#0A3D62";

export default function About() {
  return (
    <section
      id="about"
      style={{
        width: "100%",
        backgroundColor: "white",
        padding: "100px 0",
      }}
    >
      <Box sx={{ width: "100%", margin: "0 auto" }}>
        <Grid container spacing={6}>
          {/* LEFT COLUMN */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h3"
              sx={{ fontWeight: 800, color: "black", mb: 3 }}
            >
              About Sjenica Lake Tours
            </Typography>

            {/* Paragraphs */}
            <Typography
              variant="body1"
              sx={{ fontSize: "1.1rem", color: "#444", mb: 2, lineHeight: 1.7 }}
            >
              For over a decade, we've been sharing the pristine beauty of Sjenica
              Lake with visitors from around the world. Our passion for this remarkable
              destination drives us to create unforgettable experiences that connect you
              with nature, culture, and the warm hospitality of our region.
            </Typography>

            <Typography
              variant="body1"
              sx={{ fontSize: "1.1rem", color: "#444", mb: 4, lineHeight: 1.7 }}
            >
              Located in the heart of Serbia's Pešter plateau, Sjenica Lake offers
              crystal-clear waters surrounded by rolling hills and diverse wildlife.
              Whether you're seeking adventure, relaxation, or cultural discovery,
              our expertly crafted tours provide the perfect gateway to this natural paradise.
            </Typography>

            {/* 3 Info Boxes */}
            <Stack direction="row" spacing={2}>
              <InfoTag
                text="Est. 2012"
                bgColor="#DCEBFF"
                textColor="#0A3D62"
              />
              <InfoTag
                text="Eco-Certified"
                bgColor="#DFF4E0"
                textColor="#206B2F"
              />
              <InfoTag
                text="Local Owned"
                bgColor="#F0E4FF"
                textColor="#572A87"
              />
            </Stack>
          </Grid>

          {/* RIGHT COLUMN */}
          <Grid item xs={12} md={6}>
            <Grid container spacing={3}>

              {/* Expert Guides */}
              <Grid item xs={12} sm={6}>
                <FeatureBox
                  icon={<VerifiedIcon fontSize="large" sx={{ color: darkBlue }} />}
                  title="Expert Guides"
                  text="Local experts with deep knowledge of Sjenica Lake's history, wildlife, and hidden gems."
                />
              </Grid>

              {/* Safety First */}
              <Grid item xs={12} sm={6}>
                <FeatureBox
                  icon={<HealthAndSafetyIcon fontSize="large" sx={{ color: darkBlue }} />}
                  title="Safety First"
                  text="All tours include safety equipment and are led by certified guides with first aid training."
                />
              </Grid>

              {/* Eco-Friendly */}
              <Grid item xs={12} sm={6}>
                <FeatureBox
                  icon={<PublicIcon fontSize="large" sx={{ color: darkBlue }} />}
                  title="Eco-Friendly"
                  text="We're committed to sustainable tourism that preserves the natural beauty of our region."
                />
              </Grid>

              {/* Cultural Immersion */}
              <Grid item xs={12} sm={6}>
                <FeatureBox
                  icon={<PublicIcon fontSize="large" sx={{ color: darkBlue }} />}
                  title="Cultural Immersion"
                  text="Experience authentic Serbian culture, traditions, and cuisine during your visit."
                />
              </Grid>

            </Grid>
          </Grid>
        </Grid>
      </Box>
    </section>
  );
}

/* ===================== SMALL COMPONENTS ===================== */

function InfoTag({
  text,
  bgColor,
  textColor,
}: {
  text: string;
  bgColor: string;
  textColor: string;
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        px: 3,
        py: 1.5,
        borderRadius: "10px",
        backgroundColor: bgColor,
      }}
    >
      <Typography sx={{ color: textColor, fontWeight: 700 }}>
        {text}
      </Typography>
    </Paper>
  );
}

function FeatureBox({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: "16px",
        backgroundColor: "rgba(0,0,0,0.05)",
        backdropFilter: "blur(8px)",
        minHeight: "200px",
      }}
    >
      <Box sx={{ mb: 1 }}>{icon}</Box>

      <Typography
        variant="h5"
        sx={{ fontWeight: 700, color: "black", mb: 1 }}
      >
        {title}
      </Typography>

      <Typography sx={{ color: "#444", lineHeight: 1.6 }}>
        {text}
      </Typography>
    </Paper>
  );
}
