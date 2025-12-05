import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  Dialog,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { getGallery } from "../api/galleryApi";

const Gallery: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getGallery();
        console.log("GALLERY API RESPONSE:", data);
        setItems(data);
      } catch (error) {
        console.error("Error fetching gallery:", error);
      }
    };
    fetchData();
  }, []);

  const handleOpen = (index: number) => {
    setCurrentIndex(index);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <Box id="gallery"
      component="section"
      sx={{
        width: "100%",
        py: 10,
        backgroundColor: "#1b1a338e",
        textAlign: "center",
        
      }}
    >
      <Typography variant="h3" fontWeight="bold" color="white" mb={1}>
        Photo Gallery
      </Typography>
      <Typography variant="h6" color="white" mb={5}>
        See the breathtaking beauty of Sjenica Lake through the eyes of our guests
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          justifyContent: "center",
        }}
      >
        {items.map((item, index) => (
          <Card
            key={item.galleryId}
            sx={{
              width: 500, // bigger size
              height: 400, // bigger size
              cursor: "pointer",
              borderRadius: 3,
              overflow: "hidden",
              position: "relative",
              transition: "transform 0.3s",
              "&:hover": { transform: "scale(1.05)" },
            }}
            onClick={() => handleOpen(index)}
          >
            <CardMedia
              component="img"
              image={item.imageUrl}
              alt={item.description}
              sx={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            {/* Hover overlay with description */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
                opacity: 0,
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                px: 2,
                transition: "opacity 0.3s",
                "&:hover": { opacity: 1 },
              }}
            >
              <Typography variant="body1" fontWeight="bold">
                {item.description}
              </Typography>
            </Box>
          </Card>
        ))}
      </Box>

      {/* Lightbox */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
            boxShadow: "none",
            overflow: "visible",
          },
        }}
      >
        <Box sx={{ position: "relative", display: "flex", alignItems: "center" }}>
          <IconButton
            onClick={handlePrev}
            sx={{ position: "absolute", left: -50, color: "white", zIndex: 10 }}
          >
            <ArrowBackIosNewIcon fontSize="large" />
          </IconButton>

          <Box sx={{ position: "relative" }}>
            <img
              src={items[currentIndex]?.imageUrl}
              alt={items[currentIndex]?.description}
              style={{
                width: 'auto',
                height: 600,
                borderRadius: 16,
                objectFit: "cover",
              }}
            />
            <Typography
              variant="body1"
              color="white"
              sx={{
                position: "absolute",
                bottom: -40,
                left: "50%",
                transform: "translateX(-50%)",
                textAlign: "center",
              }}
            >
              {items[currentIndex]?.description}
            </Typography>
          </Box>

          <IconButton
            onClick={handleNext}
            sx={{ position: "absolute", right: -50, color: "white", zIndex: 10 }}
          >
            <ArrowForwardIosIcon fontSize="large" />
          </IconButton>

          <IconButton
            onClick={handleClose}
            sx={{ position: "absolute", top: -50, right: 0, color: "white" }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </Dialog>
    </Box>
  );
};

export default Gallery;
