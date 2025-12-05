import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  Stack,
  Divider,
  Snackbar,
  Alert,
  Grid,
  TextField,
  MenuItem,
  Chip,
  CircularProgress,
} from "@mui/material";
import { getBookings, verifyBooking } from "../api/adminApi";

interface Booking {
  bookId: number;
  name: string;
  email: string;
  phone: string;
  numOfGuests: number;
  date: string; // ISO string
  message: string;
  status: "Pending" | "Verified";
}

const BookingVerification: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState<"All" | "Pending" | "Verified">("All");
  const [fromDate, setFromDate] = useState<string>(""); // yyyy-mm-dd
  const [toDate, setToDate] = useState<string>(""); // yyyy-mm-dd
  const [searchTerm, setSearchTerm] = useState<string>("");

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await getBookings();
      // defensive: ensure array
      setBookings(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setErrorMsg("Failed to fetch bookings");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Format date
  const formatDate = (d: string) =>
    new Date(d).toLocaleString("en-GB", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

  // Filtered bookings (memoized)
  const filtered = useMemo(() => {
    const from = fromDate ? new Date(fromDate).setHours(0, 0, 0, 0) : null;
    const to = toDate ? new Date(toDate).setHours(23, 59, 59, 999) : null;

    return bookings.filter((b) => {
      // status filter
      if (statusFilter !== "All" && b.status !== statusFilter) return false;

      // date filter
      if ((from || to) && b.date) {
        const booked = new Date(b.date).getTime();
        if (from && booked < from) return false;
        if (to && booked > to) return false;
      }

      // search filter (name, email, phone)
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        if (
          !b.name.toLowerCase().includes(q) &&
          !b.email.toLowerCase().includes(q) &&
          !b.phone.toLowerCase().includes(q) &&
          !b.message.toLowerCase().includes(q)
        ) {
          return false;
        }
      }

      return true;
    });
  }, [bookings, statusFilter, fromDate, toDate, searchTerm]);

  const pending = filtered.filter((b) => b.status === "Pending");
  const verified = filtered.filter((b) => b.status === "Verified");

  const handleVerify = async (id: number) => {
    try {
      // log the payload for debugging (as requested)
      const payload = { BookId: id };
      console.log("VERIFY payload ->", payload);

      await verifyBooking(id);
      setSuccessMsg("Booking verified!");
      fetchBookings();
    } catch (err) {
      console.error("Error verifying booking:", err);
      setErrorMsg("Error verifying booking");
    }
  };

  // Shared futuristic card style (matches ToursManager look)
  const containerBg = { backgroundColor: "#e9f5f9", minHeight: "100vh", p: { xs: 2, md: 4 } };
  const panelStyle = {
    p: 3,
    backgroundColor: "#ffffff",
    borderRadius: 2,
    boxShadow: 3,
  };
  const glassCard = {
    p: 2,
    borderRadius: 2,
    background: "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(245,245,245,0.85))",
    border: "1px solid rgba(2, 136, 209, 0.08)",
    boxShadow: "0 8px 24px rgba(2,120,180,0.06)",
    transition: "0.2s ease",
    "&:hover": { transform: "translateY(-4px)", boxShadow: "0 12px 38px rgba(2,120,180,0.10)" },
  };

  return (
    <Box width={1500} sx={containerBg}>
      <Box sx={panelStyle}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: "#0277bd" }} mb={2}>
          Booking Verification
        </Typography>

        {/* Filters row */}
        <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={12} md={3}>
            <TextField
              select
              fullWidth
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              size="small"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Verified">Verified</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={6} md={3}>
            <TextField
              fullWidth
              label="From date"
              type="date"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </Grid>

          <Grid item xs={6} md={3}>
            <TextField
              fullWidth
              label="To date"
              type="date"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              size="small"
              label="Search (name, email, phone, msg)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Grid>
        </Grid>

        {/* Counts & Loading */}
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }} flexWrap="wrap">
          <Chip label={`Showing: ${filtered.length}`} color="primary" />
          <Chip label={`Pending: ${bookings.filter(b => b.status === "Pending").length}`} />
          <Chip label={`Verified: ${bookings.filter(b => b.status === "Verified").length}`} />
          {loading && <CircularProgress size={20} sx={{ ml: 1 }} />}
          <Box sx={{ ml: "auto" }}>
            <Button variant="outlined" onClick={fetchBookings} size="small">
              Refresh
            </Button>
          </Box>
        </Stack>

        {/* Grid of bookings */}
        <Box sx={{ mt: 1 }}>
          {/* Pending first (if statusFilter allows) */}
          {(statusFilter === "All" || statusFilter === "Pending") && (
            <>
              <Typography variant="h6" sx={{ mt: 1, mb: 1, color: "#ff9800" }}>
                Pending
              </Typography>

              {pending.length === 0 && <Typography color="text.secondary">No pending bookings.</Typography>}

              <Grid container spacing={2}>
                {pending.map((b) => (
                  <Grid item xs={12} sm={6} md={4} key={b.bookId}>
                    <Card sx={glassCard}>
                      <CardContent>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            {b.name}
                          </Typography>
                          <Chip label={b.status} color="warning" size="small" />
                        </Stack>

                        <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
                          <strong>Email:</strong> {b.email}
                          <br />
                          <strong>Phone:</strong> {b.phone}
                          <br />
                          <strong>Guests:</strong> {b.numOfGuests}
                          <br />
                          <strong>Date:</strong> {formatDate(b.date)}
                        </Typography>

                        <Divider sx={{ my: 1 }} />

                        <Typography variant="body2" sx={{ mb: 1 }}>
                          <strong>Message:</strong> {b.message || "—"}
                        </Typography>

                        <Stack direction="row" spacing={1}>
                          <Button
                            size="small"
                            variant="contained"
                            sx={{
                              background: "linear-gradient(45deg, #4facfe, #00f2fe)",
                              color: "#000",
                              fontWeight: 600,
                            }}
                            onClick={() => handleVerify(b.bookId)}
                          >
                            Verify
                          </Button>

                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => navigator.clipboard?.writeText(`${b.name} — ${b.email} — ${b.phone}`)}
                          >
                            Copy
                          </Button>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </>
          )}

          {/* Verified section */}
          {(statusFilter === "All" || statusFilter === "Verified") && (
            <>
              <Typography variant="h6" sx={{ mt: 3, mb: 1, color: "#2e7d32" }}>
                Verified
              </Typography>

              {verified.length === 0 && <Typography color="text.secondary">No verified bookings.</Typography>}

              <Grid container spacing={2}>
                {verified.map((b) => (
                  <Grid item xs={12} sm={6} md={4} key={b.bookId}>
                    <Card sx={glassCard}>
                      <CardContent>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            {b.name}
                          </Typography>
                          <Chip label={b.status} color="success" size="small" />
                        </Stack>

                        <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
                          <strong>Email:</strong> {b.email}
                          <br />
                          <strong>Phone:</strong> {b.phone}
                          <br />
                          <strong>Guests:</strong> {b.numOfGuests}
                          <br />
                          <strong>Date:</strong> {formatDate(b.date)}
                        </Typography>

                        <Divider sx={{ my: 1 }} />

                        <Typography variant="body2">{b.message || "—"}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </>
          )}
        </Box>
      </Box>

      {/* Snackbars */}
      <Snackbar open={!!successMsg} autoHideDuration={2500} onClose={() => setSuccessMsg(null)}>
        <Alert severity="success">{successMsg}</Alert>
      </Snackbar>

      <Snackbar open={!!errorMsg} autoHideDuration={3000} onClose={() => setErrorMsg(null)}>
        <Alert severity="error">{errorMsg}</Alert>
      </Snackbar>
    </Box>
  );
};

export default BookingVerification;
