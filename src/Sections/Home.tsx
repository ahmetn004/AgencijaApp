import { useRef, useState } from "react";
import { Box, Typography, Stack, Button, Paper } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import PeopleIcon from "@mui/icons-material/People";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const darkBlue = "#0A3D62";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};
  const toggleVideo = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section id="home" style={{ width: "100%", height: "100vh", position: "relative" }}>
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -1,
        }}
      >
        <source src="https://media.istockphoto.com/id/1479254244/video/speed-ramp-raindrop-falling-from-leaf-rippling-green-water-surface.mp4?s=mp4-640x640-is&k=20&c=5Cg_4ygMf_9TKbI4tvR2tcmg4F52WXyUeM12qlJw0xA=" type="video/mp4" />
      </video>

      {/* Overlay (dark gradient for readability) */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.55))",
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          px: 3,
        }}
      >
        {/* H1 Text */}
        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            color: "white",
            mb: 2,
            textShadow: "0 4px 10px rgba(0,0,0,0.5)",
          }}
        >
          Discover the Magic of <br /> Sjenica Lake
        </Typography>

        {/* H3 Text */}
        <Typography
          variant="h6"
          sx={{
            maxWidth: "700px",
            color: "rgba(255,255,255,0.85)",
            mb: 4,
            lineHeight: 1.5,
          }}
        >
          Experience breathtaking natural beauty, crystal-clear waters,
          and unforgettable adventures in Serbia's hidden gem.
        </Typography>

        {/* 3 Feature Boxes */}
        <Stack direction="row" spacing={3} sx={{ mb: 4 }}>
          <BlurBox icon={<StarIcon />} text="4.9 / 5 Rating" />
          <BlurBox icon={<PeopleIcon />} text="2000+ Happy Guests" />
          <BlurBox icon={<CalendarMonthIcon />} text="Year-Round Tours" />
        </Stack>

        {/* Buttons */}
        <Stack direction="row" spacing={2}>
          {/* Book Tour Button */}
          <Button
            variant="contained"
            sx={{
              backgroundColor: darkBlue,
              color: "white",
              px: 4,
              py: 1.3,
              fontSize: "1rem",
              fontWeight: 600,
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#093457",
              },
            }}
            onClick={() => scrollToSection("tours")}
            endIcon={<ArrowForwardIcon />}
          >
            Book Tours
          </Button>

          {/* Watch Video Button */}
          <Button
            variant="outlined"
            onClick={toggleVideo}
            sx={{
              color: "white",
              borderColor: "white",
              px: 4,
              py: 1.3,
              fontSize: "1rem",
              fontWeight: 600,
              borderRadius: "8px",
              backgroundColor: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(6px)",
              "&:hover": {
                borderColor: "white",
                backgroundColor: "rgba(255,255,255,0.2)",
              },
            }}
            startIcon={isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
          >
            {isPlaying ? "Stop Video" : "Watch Video"}
          </Button>
        </Stack>
      </Box>
    </section>
  );
}

/* =============== REUSABLE BLUR BOX COMPONENT =============== */

function BlurBox({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <Paper
      elevation={3}
      sx={{
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        borderRadius: "12px",
        px: 3,
        py: 2,
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        color: "white",
        minWidth: "200px",
      }}
    >
      {icon}
      <Typography sx={{ fontWeight: 600 }}>{text}</Typography>
    </Paper>
  );
}
