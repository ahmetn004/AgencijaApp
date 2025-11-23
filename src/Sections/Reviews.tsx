import { Box, Typography, Grid, Divider } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import StarIcon from "@mui/icons-material/Star";

const starIcons = (
  <>
    {Array.from({ length: 5 }).map((_, i) => (
      <StarIcon key={i} sx={{ color: "gold", fontSize: 20 }} />
    ))}
  </>
);

export default function Reviews() {
  return (
    <Box id="reviews" sx={{ width: "100%", py: 10, backgroundColor: "#f5f5f5" }}>
      {/* Section Title */}
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography variant="h4" fontWeight="bold" color="black">
          What Our Guests Say
        </Typography>
        <Typography variant="h6" color="gray">
          Read authentic reviews from travelers who've experienced the magic of
          Sjenica Lake
        </Typography>
      </Box>

      {/* Reviews Grid */}
      <Grid container spacing={4} justifyContent="center">
        {[1, 2, 3, 4].map((_, index) => (
          <Grid
            key={index}
            item
            xs={12}
            md={5}
            sx={{ mt: index >= 2 ? 4 : 0 }} // Gap between first and second row
          >
            <Box
              sx={{
                backgroundColor: "white",
                p: 2.5, // slightly smaller padding
                borderRadius: 2,
                boxShadow: "0px 4px 10px rgba(0,0,0,0.08)",
                minHeight: 220, // smaller height
              }}
            >
              {/* Quote + Stars */}
              <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
                <FormatQuoteIcon sx={{ fontSize: 28, mr: 1, color: "#002B5B" }} />
                {starIcons}
              </Box>

              {/* Review Text */}
              <Typography
                variant="subtitle1"
                fontStyle="italic"
                sx={{ mb: 1.5, color: "black", lineHeight: 1.4, fontSize: "0.95rem" }}
              >
                Absolutely breathtaking experience! The lake is pristine and our
                guide was incredibly knowledgeable about the local wildlife and
                history. The boat tour was the highlight of our Serbian adventure.
              </Typography>

              <Divider sx={{ my: 1.5 }} />

              {/* Bottom Section */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                }}
              >
                {/* Left Column */}
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold" color="black">
                    Sarah Johnson
                  </Typography>
                  <Typography variant="body2" color="gray">
                    United Kingdom
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#003B73", fontWeight: "bold" }}
                  >
                    Full Day Lake Adventure
                  </Typography>
                </Box>

                {/* Right Side Date */}
                <Typography variant="body2" color="gray">
                  October 2024
                </Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>

      {/* Overall Rating Box */}
      <Box
        sx={{
          mt: 8,
          mx: "auto",
          width: { xs: "90%", md: "50%" },
          backgroundColor: "white",
          p: 4,
          borderRadius: 2,
          textAlign: "center",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <Typography variant="h5" fontWeight="bold" color="black" sx={{ mb: 2 }}>
          Overall Rating
        </Typography>

        {/* Rating Row */}
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mb: 1 }}>
          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{ color: "#003B73", mr: 1 }}
          >
            4.9
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Box sx={{ display: "flex" }}>{starIcons}</Box>
            <Typography variant="subtitle2" color="gray">
              Based on 247 reviews
            </Typography>
          </Box>
        </Box>

        <Typography
          variant="subtitle1"
          sx={{ mt: 2, color: "gray", maxWidth: 500, mx: "auto" }}
        >
          Join hundreds of satisfied travelers who've discovered the beauty of
          Sjenica Lake
        </Typography>
      </Box>
    </Box>
  );
}
