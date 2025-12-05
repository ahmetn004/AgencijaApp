import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { getTours } from "../api/tourApi";
import TourCard from "./TourCard";

const Tours: React.FC = () => {
  const [tours, setTours] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTours();
        console.log("TOURS API RESPONSE:", data);

        setTours(Array.isArray(data) ? data : data?.$values || []);
      } catch (err) {
        console.error("Error fetching tours:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <Box
      id="tours"
      sx={{
        width: "100%",
        backgroundColor: "white",
        py: 10,
        textAlign: "center",
        borderBottom: "2px solid #e0e0e0", // bottom border
      }}
    >
      {/* Section Title */}
      <Typography variant="h3" fontWeight="bold" color="black" mb={2}>
        Featured Tours
      </Typography>

      <Typography variant="h6" color="black" mb={6}>
        Discover the beauty of Sjenica Lake through our carefully crafted tour experiences
      </Typography>

      {/* Tours Grid */}
      <Box
        sx={{
          display: "flex",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          justifyContent: "center", // center the cards
          gap: 4,
          px: 4,
        }}
      >
        {tours.map((tour) => (
          <TourCard key={tour.tourId} tour={tour} />
        ))}
      </Box>
    </Box>
  );
};

export default Tours;
