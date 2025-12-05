import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Grid,
  TextField,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  getGallery,
  createGalleryImages,
  updateGalleryImage,
  deleteGalleryImages,
} from "../api/adminApi";

interface GalleryItem {
  galleryId: number;
  imageUrl: string;
  description: string;
}

const GalleryManager: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [description, setDescription] = useState("");
  const [updateDesc, setUpdateDesc] = useState("");
  const [updateFile, setUpdateFile] = useState<File | null>(null);
  const [updateId, setUpdateId] = useState<number | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const data = await getGallery();
      setGallery(data);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to fetch gallery.");
    }
  };

  const handleUpload = async () => {
    if (!selectedFiles) return;
    const formData = new FormData();
   Array.from(selectedFiles).forEach(file => formData.append("images", file));
formData.append("description", description);
    await createGalleryImages(formData);
    fetchGallery();
  };

  const handleUpdate = async () => {
    if (!updateId) return;
    const formData = new FormData();
    formData.append("GalleryId", updateId.toString());
    formData.append("Description", updateDesc);
    if (updateFile) formData.append("NewImage", updateFile);

    for (let pair of formData.entries()) {
      console.log("Update Gallery FormData:", pair[0], pair[1]);
    }

    try {
      await updateGalleryImage(formData);
      setUpdateId(null);
      setUpdateDesc("");
      setUpdateFile(null);
      fetchGallery();
      setSuccessMsg("Gallery updated successfully!");
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to update gallery.");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteGalleryImages([id]);
      fetchGallery();
      setSuccessMsg("Gallery image deleted!");
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to delete image.");
    }
  };

return (
  <Box
    sx={{
      p: 4,
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0f1a, #101726)",
      color: "white",
    }}
  >
    <Typography
      variant="h4"
      sx={{
        mb: 4,
        textAlign: "center",
        fontWeight: 700,
        letterSpacing: 1,
        color: "#00eaff",
        textShadow: "0 0 12px rgba(0,255,255,0.5)",
      }}
    >
      Gallery Manager
    </Typography>

    {/* Upload Box */}
    <Box
      sx={{
        mb: 4,
        p: 3,
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 0 25px rgba(0,255,255,0.15)",
        display: "flex",
        alignItems: "center",
        gap: 2,
      }}
    >
      <input
        type="file"
        multiple
        style={{ color: "white" }}
        onChange={(e) => setSelectedFiles(e.target.files)}
      />

      <TextField
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        sx={{
          flex: 1,
          input: { color: "white" },
          label: { color: "#00eaff" },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(255,255,255,0.3)",
          },
        }}
      />

      <Button
        variant="contained"
        onClick={handleUpload}
        sx={{
          px: 3,
          background: "linear-gradient(90deg, #00eaff, #007bff)",
          color: "#000",
          fontWeight: 600,
          borderRadius: "12px",
          "&:hover": {
            background: "linear-gradient(90deg, #00cce0, #0066d6)",
          },
        }}
      >
        Upload
      </Button>
    </Box>

    {/* Update Panel */}
    {updateId && (
      <Box
        sx={{
          mb: 4,
          p: 3,
          borderRadius: "20px",
          background: "rgba(0,255,120,0.08)",
          border: "1px solid rgba(0,255,120,0.25)",
          boxShadow: "0 0 25px rgba(0,255,120,0.25)",
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography sx={{ color: "#7effa1", fontWeight: 600 }}>
          Updating ID: {updateId}
        </Typography>

        <TextField
          label="New Description"
          value={updateDesc}
          onChange={(e) => setUpdateDesc(e.target.value)}
          sx={{
            flex: 1,
            input: { color: "white" },
            label: { color: "#7effa1" },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(255,255,255,0.3)",
            },
          }}
        />

        <input
          type="file"
          style={{ color: "white" }}
          onChange={(e) =>
            setUpdateFile(e.target.files ? e.target.files[0] : null)
          }
        />

        <Button
          variant="contained"
          onClick={handleUpdate}
          sx={{
            px: 3,
            background: "linear-gradient(90deg, #7effa1, #3cff7a)",
            color: "#000",
            fontWeight: 600,
            borderRadius: "12px",
            "&:hover": {
              background: "linear-gradient(90deg, #5cff90, #2aff64)",
            },
          }}
        >
          Save
        </Button>
      </Box>
    )}

    {/* Gallery Grid */}
    <Grid container spacing={3}>
      {gallery.map((item) => (
        <Grid item xs={12} sm={6} md={4} key={item.galleryId}>
          <Card
            sx={{
              borderRadius: "18px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 0 20px rgba(0,255,255,0.12)",
              overflow: "hidden",
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: "0 0 25px rgba(0,255,255,0.25)",
              },
            }}
          >
            <CardContent>
              <img
                src={item.imageUrl}
                alt={item.description}
                style={{
                  width: "100%",
                  borderRadius: 12,
                  marginBottom: 10,
                  transition: "0.3s",
                  boxShadow: "0 0 15px rgba(0,255,255,0.25)",
                }}
              />

              <Typography sx={{ color: "#00eaff", fontWeight: 500 }}>
                {item.description}
              </Typography>
            </CardContent>

            <CardActions sx={{ justifyContent: "space-between" }}>
              <IconButton
                sx={{ color: "#00eaff" }}
                onClick={() => {
                  setUpdateId(item.galleryId);
                  setUpdateDesc(item.description);
                }}
              >
                <EditIcon />
              </IconButton>

              <IconButton
                sx={{ color: "#ff4f4f" }}
                onClick={() => handleDelete(item.galleryId)}
              >
                <DeleteIcon />
              </IconButton>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>

    {/* Toasts */}
    <Snackbar
      open={!!successMsg}
      autoHideDuration={3000}
      onClose={() => setSuccessMsg(null)}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert severity="success">{successMsg}</Alert>
    </Snackbar>

    <Snackbar
      open={!!errorMsg}
      autoHideDuration={3000}
      onClose={() => setErrorMsg(null)}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert severity="error">{errorMsg}</Alert>
    </Snackbar>
  </Box>
);

};

export default GalleryManager;
