import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Chip,
  Stack,
  Divider,
  Button,
  Dialog,
  TextField,
  Grid,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PeopleIcon from "@mui/icons-material/People";
import StarIcon from "@mui/icons-material/Star";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import DirectionsBoatIcon from "@mui/icons-material/DirectionsBoat";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import CloseIcon from "@mui/icons-material/Close";
import { getTourById } from "../api/tourApi";
import axios from "axios";

import { Formik, Form } from "formik";
import * as Yup from "yup";

// ---------------- ICON HANDLER ---------------- //
const typeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "swimming":
      return <DirectionsBoatIcon sx={{ color: "white" }} />;
    case "photo":
      return <CameraAltIcon sx={{ color: "white" }} />;
    case "hiking":
      return <LocalActivityIcon sx={{ color: "white" }} />;
    default:
      return <StarIcon sx={{ color: "white" }} />;
  }
};

const TourPage = () => {
  const { id } = useParams();
  const [tour, setTour] = useState<any>(null);
  const [openForm, setOpenForm] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  // ---------------- FETCH TOUR ---------------- //
  useEffect(() => {
    const fetchTour = async () => {
      const data = await getTourById(Number(id));
      setTour(data);
    };
    fetchTour();
  }, [id]);

  if (!tour) return <Typography>Loading...</Typography>;

  // ---------------- VALIDATION SCHEMA ---------------- //
  const validationSchema = Yup.object({
    name: Yup.string().required("Full name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    phone: Yup.string()
      .matches(
        /^\+?[0-9\- ]{6,20}$/,
        "Invalid phone number. Must start with + and contain 6-20 digits, spaces or dashes allowed"
      )
      .required("Phone number is required"),
    numOfGuests: Yup.number()
      .min(tour.minPeople, `Minimum is ${tour.minPeople}`)
      .max(tour.maxPeople, `Maximum is ${tour.maxPeople}`)
      .required("Number of guests is required"),
    preferredDate: Yup.date()
      .min(
        new Date(Date.now() + 24 * 60 * 60 * 1000),
        "Date must be in the future"
      )
      .required("Select a date"),
    message: Yup.string(),
  });

  return (
    <Box sx={{ width: "200vh", minHeight: "100vh", bgcolor: "#f9f9f9", py: 8 }}>
      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          px: 2,
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {/* ------------ TITLE ------------ */}
        <Typography variant="h3" fontWeight="bold" color="primary.main">
          {tour.title}
        </Typography>

        <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.8 }}>
          {tour.description}
        </Typography>

        <Divider />

        {/* ------------ INFO ICONS ------------ */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              bgcolor: "primary.main",
              color: "white",
              borderRadius: 2,
              px: 3,
              py: 1.5,
            }}
          >
            {typeIcon(tour.type)}
            <Typography ml={1} fontWeight="bold">
              {tour.price}€
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 3,
              py: 1.5,
              borderRadius: 2,
              bgcolor: "grey.200",
            }}
          >
            <AccessTimeIcon />
            <Typography>{tour.duration}h</Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 3,
              py: 1.5,
              borderRadius: 2,
              bgcolor: "grey.200",
            }}
          >
            <PeopleIcon />
            <Typography>
              {tour.minPeople}-{tour.maxPeople} people
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 3,
              py: 1.5,
              borderRadius: 2,
              bgcolor: "grey.200",
            }}
          >
            <StarIcon sx={{ color: "gold" }} />
            <Typography fontWeight="bold">{tour.averageRating}</Typography>
          </Box>
        </Stack>

        {/* ------------ ACCOLADES ------------ */}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {tour.accolades?.map((acc: string, i: number) => (
            <Chip key={i} label={acc} color="primary" />
          ))}
        </Box>

        {/* ------------ BOOK BUTTON ------------ */}
        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            color="primary"
            sx={{ fontWeight: "bold", px: 5, py: 1.5 }}
            onClick={() => setOpenForm(true)}
          >
            Book This Tour →
          </Button>
        </Box>

        {/* =================================================================== */}
        {/*                           BOOKING FORM                              */}
        {/* =================================================================== */}

        <Dialog
          open={openForm}
          onClose={() => setOpenForm(false)}
          PaperProps={{ sx: { borderRadius: 3, p: 4, width: "90%", maxWidth: 600 } }}
        >
          <Box sx={{ position: "relative" }}>
            <IconButton
              onClick={() => setOpenForm(false)}
              sx={{ position: "absolute", top: 8, right: 8 }}
            >
              <CloseIcon />
            </IconButton>

            <Typography variant="h4" fontWeight="bold" mb={3}>
              Book This Tour
            </Typography>

            <Formik
              initialValues={{
                name: "",
                email: "",
                phone: "",
                numOfGuests: tour.minPeople,
                preferredDate: "",
                message: "",
              }}
              validationSchema={validationSchema}
              onSubmit={async (values, { resetForm }) => {
                try {
                  await axios.post("/api/Book", {
                    ...values,
                    tourId: Number(id),
                  });

                  setToastOpen(true);
                  resetForm();
                  setOpenForm(false);
                } catch (err) {
                  console.error("Booking error:", err);
                }
              }}
            >
              {({ values, errors, touched, handleChange }) => (
                <Form>
                  <Grid container spacing={2}>
                    {/* NAME */}
                    <Grid item xs={12} sm={6}>
                      <Typography>Full Name</Typography>
                      <TextField
                        fullWidth
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        error={touched.name && Boolean(errors.name)}
                        helperText={touched.name && errors.name}
                        sx={{ mt: 1 }}
                      />
                    </Grid>

                    {/* EMAIL */}
                    <Grid item xs={12} sm={6}>
                      <Typography>Email</Typography>
                      <TextField
                        fullWidth
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        error={touched.email && Boolean(errors.email)}
                        helperText={touched.email && errors.email}
                        sx={{ mt: 1 }}
                      />
                    </Grid>

                    {/* PHONE */}
                    <Grid item xs={12} sm={6}>
                      <Typography>Phone</Typography>
                      <TextField
                        fullWidth
                        name="phone"
                        value={values.phone}
                        onChange={handleChange}
                        error={touched.phone && Boolean(errors.phone)}
                        helperText={touched.phone && errors.phone}
                        sx={{ mt: 1 }}
                      />
                    </Grid>

                    {/* GUESTS  */}
                    <Grid item xs={12} sm={6}>
                      <Typography>Number of Guests</Typography>
                      <TextField
                        fullWidth
                        type="number"
                        name="numOfGuests"
                        value={values.numOfGuests}
                        onChange={handleChange}
                        error={touched.numOfGuests && Boolean(errors.numOfGuests)}
                        helperText={
                          touched.numOfGuests && typeof errors.numOfGuests === "string"
                            ? errors.numOfGuests
                            : ""
                        }
                        sx={{ mt: 1 }}
                      />
                    </Grid>

                    {/* DATE */}
                    <Grid item xs={12}>
                      <Typography>Preferred Date</Typography>
                      <TextField
                        fullWidth
                        type="date"
                        name="preferredDate"
                        value={values.preferredDate}
                        onChange={handleChange}
                        error={touched.preferredDate && Boolean(errors.preferredDate)}
                        helperText={
                          touched.preferredDate && typeof errors.preferredDate === "string"
                            ? errors.preferredDate
                            : ""
                        }
                        sx={{ mt: 1 }}
                        InputLabelProps={{ shrink: true }}
                      />
                    </Grid>

                    {/* MESSAGE */}
                    <Grid item xs={12}>
                      <Typography>Additional Message</Typography>
                      <TextField
                        fullWidth
                        multiline
                        rows={4}
                        name="message"
                        value={values.message}
                        onChange={handleChange}
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                  </Grid>

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    sx={{ mt: 4, fontWeight: "bold", px: 5, py: 1.5 }}
                  >
                    Send Booking Request
                  </Button>
                </Form>
              )}
            </Formik>
          </Box>
        </Dialog>

        {/* SUCCESS TOAST */}
        <Snackbar
          open={toastOpen}
          autoHideDuration={4000}
          onClose={() => setToastOpen(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert severity="success" sx={{ width: "100%" }}>
            You will receive an email confirmation soon!
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
};

export default TourPage;
