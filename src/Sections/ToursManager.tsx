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
  Stack,
  Chip,
  Avatar,
  InputAdornment,
  MenuItem,
  Divider,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import { getTours, createTour, updateTour, deleteTour } from "../api/adminApi";

interface TourItem {
  tourId: number;
  title: string;
  description: string;
  type: string;
  price: number;
  duration: number;
  minPeople: number;
  maxPeople: number;
  accolades: string[]; // stored as array
  mainPicture?: string;
}

const tourTypes = ["hiking", "swimming", "photo"];

const ToursManager: React.FC = () => {
  const [tours, setTours] = useState<TourItem[]>([]);
  const [loadng, setLoading] = useState(false);

  // form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState(tourTypes[0]);
  const [price, setPrice] = useState<number | "">("");
  const [duration, setDuration] = useState<number | "">("");
  const [minPeople, setMinPeople] = useState<number | "">(1);
  const [maxPeople, setMaxPeople] = useState<number | "">(1);
  const [accolades, setAccolades] = useState<string[]>([]);
  const [accoladeText, setAccoladeText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [updateId, setUpdateId] = useState<number | null>(null);

  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    setLoading(true);
    try {
      const data = await getTours();
      // normalize accolades to array if backend returns comma string
      const normalized = Array.isArray(data)
        ? data.map((t: any) => ({
            ...t,
            accolades: Array.isArray(t.accolades)
              ? t.accolades
              : typeof t.accolades === "string"
              ? t.accolades
                  .split(",")
                  .map((s: string) => s.trim())
                  .filter(Boolean)
              : [],
          }))
        : [];
      setTours(normalized);
    } catch (err) {
      console.error("Error fetching tours:", err);
      setErrorMsg("Failed to fetch tours");
    } finally {
      setLoading(false);
    }
  };

  // add accolade chip
  const handleAddAccolade = () => {
    const txt = accoladeText.trim();
    if (!txt) return;
    setAccolades((prev) => Array.from(new Set([...prev, txt])));
    setAccoladeText("");
  };

  const handleRemoveAccolade = (label: string) => {
    setAccolades((prev) => prev.filter((a) => a !== label));
  };

  const onFileChange = (f: File | null) => {
    setFile(f);
    if (!f) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(f);
    setPreview(url);
  };

  const validateForm = () => {
    if (!title.trim()) {
      setErrorMsg("Title is required");
      return false;
    }
    if (!description.trim()) {
      setErrorMsg("Description is required");
      return false;
    }
    if (minPeople === "" || maxPeople === "") {
      setErrorMsg("Please set min and max people");
      return false;
    }
    if (Number(minPeople) > Number(maxPeople)) {
      setErrorMsg("Min People cannot be greater than Max People");
      return false;
    }
    return true;
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setType(tourTypes[0]);
    setPrice("");
    setDuration("");
    setMinPeople(1);
    setMaxPeople(1);
    setAccolades([]);
    setAccoladeText("");
    setFile(null);
    setPreview(null);
    setUpdateId(null);
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const formData = new FormData();
    formData.append("Title", title);
    formData.append("Description", description);
    formData.append("Type", type);
    formData.append("Price", (price === "" ? "0" : String(price)));
    formData.append("Duration", (duration === "" ? "0" : String(duration)));
    formData.append("MinPeople", String(minPeople));
    formData.append("MaxPeople", String(maxPeople));
    // If your backend expects accolades as repeated fields, append accordingly.
    // We'll append as comma-separated string (your backend already accepts 'Accolades=string' in curl)
    formData.append("Accolades", accolades.join(","));
    if (file) formData.append("MainPicture", file);

    // debug log formData for inspection
    for (const pair of formData.entries()) {
      console.log("FormData:", pair[0], pair[1]);
    }

    try {
      if (updateId) {
        await updateTour(updateId, formData);
        setSuccessMsg("Tour updated successfully!");
      } else {
        await createTour(formData);
        setSuccessMsg("Tour created successfully!");
      }
      resetForm();
      fetchTours();
    } catch (err: any) {
      console.error("Error saving tour:", err);
      setErrorMsg(err?.message || "Failed to save tour");
    }
  };

  const handleEdit = (tour: TourItem) => {
    setUpdateId(tour.tourId);
    setTitle(tour.title);
    setDescription(tour.description);
    setType(tour.type);
    setPrice(tour.price ?? 0);
    setDuration(tour.duration ?? 0);
    setMinPeople(tour.minPeople ?? 1);
    setMaxPeople(tour.maxPeople ?? 1);
    setAccolades(tour.accolades ?? []);
    setFile(null);
    setPreview(tour.mainPicture ?? null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTour(id);
      setSuccessMsg("Tour deleted successfully");
      fetchTours();
    } catch (err) {
      console.error("Delete error:", err);
      setErrorMsg("Failed to delete tour");
    }
  };

  // styles matching booking panel
  const containerBg = { backgroundColor: "#e9f5f9", minHeight: "100vh", p: { xs: 2, md: 4 } };
  const panelStyle = {
    p: 3,
    backgroundColor: "#ffffff",
    borderRadius: 2,
    boxShadow: 3,
    mb: 3,
  };

  return (
    <Box sx={containerBg}>
      <Box sx={panelStyle}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: "#0277bd" }} mb={2}>
          Manage Tours
        </Typography>

        {/* Form */}
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              size="small"
            />
          </Grid>

          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              size="small"
            />
          </Grid>

          <Grid item xs={6} sm={4} md={2}>
            <TextField select fullWidth value={type} size="small" onChange={(e) => setType(e.target.value)}>
              {tourTypes.map((t) => (
                <MenuItem key={t} value={t}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={6} sm={4} md={2}>
            <TextField
              fullWidth
              label="Price (€)"
              type="number"
              size="small"
              value={price}
              onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
              InputProps={{
                startAdornment: <InputAdornment position="start">€</InputAdornment>,
              }}
            />
          </Grid>

          <Grid item xs={6} sm={4} md={2}>
            <TextField
              fullWidth
              label="Duration (h)"
              type="number"
              size="small"
              value={duration}
              onChange={(e) => setDuration(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </Grid>

          <Grid item xs={6} sm={3} md={1.5}>
            <TextField
              fullWidth
              label="Min"
              type="number"
              size="small"
              value={minPeople}
              onChange={(e) => setMinPeople(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </Grid>

          <Grid item xs={6} sm={3} md={1.5}>
            <TextField
              fullWidth
              label="Max"
              type="number"
              size="small"
              value={maxPeople}
              onChange={(e) => setMaxPeople(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Add accolade"
              size="small"
              value={accoladeText}
              onChange={(e) => setAccoladeText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  handleAddAccolade();
                }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={handleAddAccolade} aria-label="add accolade">
                      <AddIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Stack direction="row" spacing={1} mt={1} flexWrap="wrap">
              {accolades.map((a) => (
                <Chip key={a} label={a} onDelete={() => handleRemoveAccolade(a)} sx={{ mb: 1 }} />
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} md={6} container spacing={1} alignItems="center">
            <Grid item>
              <Button variant="contained" component="label" startIcon={<PhotoCamera />}>
                Browse Picture
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => onFileChange(e.target.files ? e.target.files[0] : null)}
                />
              </Button>
            </Grid>

            <Grid item>
              <Typography sx={{ fontStyle: "italic", color: "#555" }}>
                {file?.name ?? (preview ? "Using preview" : "No file selected")}
              </Typography>
            </Grid>

            <Grid item xs>
              {preview && (
                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                  <Avatar src={preview} variant="rounded" sx={{ width: 80, height: 60 }} />
                </Box>
              )}
            </Grid>
          </Grid>

          <Grid item xs={12} sx={{ display: "flex", gap: 2 }}>
            <Button variant="contained" color="success" onClick={handleSubmit} sx={{ fontWeight: 600 }}>
              {updateId ? "Update Tour" : "Add Tour"}
            </Button>
            <Button
              variant="outlined"
              onClick={() => {
                resetForm();
              }}
            >
              Reset
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Tours list */}
      <Grid container spacing={2}>
        {tours.map((tour) => (
          <Grid item xs={12} sm={6} md={4} key={tour.tourId}>
            <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar variant="rounded" src={tour.mainPicture} sx={{ width: 96, height: 72 }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {tour.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {tour.description}
                    </Typography>
                    <Stack direction="row" spacing={1} mt={1} alignItems="center">
                      <Chip label={tour.type} size="small" />
                      <Chip label={`€${tour.price}`} size="small" />
                      <Chip label={`${tour.duration}h`} size="small" />
                    </Stack>
                  </Box>
                </Stack>

                <Divider sx={{ my: 1 }} />

                <Typography variant="body2" color="text.secondary">
                  People: {tour.minPeople} - {tour.maxPeople}
                </Typography>

                <Stack direction="row" spacing={1} mt={1} flexWrap="wrap">
                  {tour.accolades?.map((a, i) => (
                    <Chip key={i} label={a} size="small" />
                  ))}
                </Stack>
              </CardContent>

              <CardActions>
                <IconButton color="primary" onClick={() => handleEdit(tour)}>
                  <EditIcon />
                </IconButton>
                <IconButton color="error" onClick={() => handleDelete(tour.tourId)}>
                  <DeleteIcon />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* toasts */}
      <Snackbar open={!!successMsg} autoHideDuration={3000} onClose={() => setSuccessMsg(null)}>
        <Alert severity="success">{successMsg}</Alert>
      </Snackbar>

      <Snackbar open={!!errorMsg} autoHideDuration={4000} onClose={() => setErrorMsg(null)}>
        <Alert severity="error">{errorMsg}</Alert>
      </Snackbar>
    </Box>
  );
};

export default ToursManager;
