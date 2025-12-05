import React from "react";
import {
  Box,
  Card,
  CardMedia,
  Typography,
  Button,
} from "@mui/material";
import { getTypeIcon } from "./icons";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PeopleIcon from "@mui/icons-material/People";
import { useNavigate } from "react-router-dom";
import { StarHalfSharp } from "@mui/icons-material";

interface TourCardProps {
  tour: any;
}

const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 380,
        borderRadius: 3,
        overflow: "hidden",
        boxShadow: 4,
       
      }}
    >
      {/* IMAGE SECTION */}
      <Box sx={{ position: "relative", height: "40%" }}>
        <CardMedia
          component="img"
          image={tour.mainPicture}
          alt={tour.title}
          sx={{ height: 200, objectFit: "cover" }}
        />

        {/* TYPE + PRICE (top left) */}
        <Box
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
            backgroundColor: "#0A2A63",
            px: 1.5,
            py: 0.7,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {getTypeIcon(tour.type)}
          <Typography sx={{ color: "white", fontWeight: "bold" }}>
            {tour.price}€
          </Typography>
        </Box>

        {/* RATING (top right) */}
        <Box
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            backgroundColor: "white",
            px: 1.5,
            py: 0.5,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          <StarHalfSharp sx={{ color: "gold" }} />
          <Typography sx={{ color: "black", fontWeight: 600 }}>
            {tour.averageRating}
          </Typography>
        </Box>
      </Box>

      {/* CONTENT */}
      <Box sx={{ p: 2 }}>
        {/* TITLE */}
        <Typography variant="h5" fontWeight="bold" margin={2} >
          {tour.title}
        </Typography>

        {/* DESCRIPTION */}
        <Typography variant="body2" color="gray"margin={1} >
          {tour.description}
        </Typography>

        {/* DURATION + PEOPLE */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AccessTimeIcon fontSize="small" />
            <Typography color="gray">{tour.duration} hours</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <PeopleIcon fontSize="small" />
            <Typography color="gray">
              {tour.minPeople}-{tour.maxPeople} people
            </Typography>
          </Box>
        </Box>

        {/* ACCOLADES */}
        <Box sx={{ mb: 2 }}>
          {tour.accolades?.map((acc: string, i: number) => (
            <Typography key={i} variant="body2" sx={{ color: "black" }}>
              • {acc}
            </Typography>
          ))}
        </Box>

        {/* BUTTON */}
        <Button
          fullWidth
          sx={{
            backgroundColor: "#0A2A63",
            color: "white",
            py: 1,
            borderRadius: 2,
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#09305A" },
          }}
          onClick={() => navigate(`/tour/${tour.tourId}`)}
        >
          Book This Tour →
        </Button>
      </Box>
    </Card>
  );
};

export default TourCard;
