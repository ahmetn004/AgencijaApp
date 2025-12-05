import React, { useState } from "react";
import { Box, List, ListItemButton, ListItemText, Divider } from "@mui/material";
import GalleryManager from "../Sections/GalleryManager";
import ToursManager from "../Sections/ToursManager";
import BookingVerification from "../Sections/BookingVerification";

const AdminPage: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState("gallery");

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: 240,
          bgcolor: "primary.main",
          color: "white",
          display: "flex",
          flexDirection: "column",
          p: 2,
        }}
      >
        <List>
          <ListItemButton onClick={() => setSelectedSection("gallery")}>
            <ListItemText primary="Manage Gallery" />
          </ListItemButton>
          <ListItemButton onClick={() => setSelectedSection("tours")}>
            <ListItemText primary="Manage Tours" />
          </ListItemButton>
          <ListItemButton onClick={() => setSelectedSection("bookings")}>
            <ListItemText primary="Verify Bookings" />
          </ListItemButton>
        </List>
        <Divider sx={{ my: 2, borderColor: "white" }} />
        <Box sx={{ mt: "auto", fontSize: 14, textAlign: "center" }}>
          Admin Panel
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, overflowY: "auto", p: 3 }}>
        {selectedSection === "gallery" && <GalleryManager />}
        {selectedSection === "tours" && <ToursManager />}
        {selectedSection === "bookings" && <BookingVerification />}
      </Box>
    </Box>
  );
};

export default AdminPage;
