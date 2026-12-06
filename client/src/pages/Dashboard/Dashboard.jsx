import { useState } from "react";
import {
  Box, Button, Chip, InputAdornment, Paper, Stack, TextField, Typography,
} from "@mui/material";
import { SearchRounded, DescriptionOutlined } from "@mui/icons-material";

function Dashboard() {
  const [search, setSearch] = useState("");

  const handleSearch = (event) => {
    event.preventDefault();
    // RAG search API integration will be added in the search feature step.
  };

  return (
    <Stack spacing={4}>
      <Box>
        <Typography variant="h4" fontWeight={700} color="#19283E" gutterBottom>
          Welcome to your Knowledge Base
        </Typography>
        <Typography color="text.secondary">
          Find clear answers from your company documents and policies.
        </Typography>
      </Box>

      <Paper elevation={0} sx={{
        p: { xs: 2.5, sm: 4 }, borderRadius: 3, border: "1px solid #E8ECF2",
        background: "linear-gradient(135deg, #FFFFFF 0%, #F2F7FF 100%)",
      }}>
        <Typography variant="h6" fontWeight={650} color="#19283E" mb={1}>
          What would you like to know?
        </Typography>
        <Typography color="text.secondary" variant="body2" mb={2.5}>
          Search HR policies, payroll information, benefits, and more.
        </Typography>
        <Box component="form" onSubmit={handleSearch}>
          <TextField
            fullWidth value={search} onChange={(event) => setSearch(event.target.value)}
            placeholder="Ask a question or search your documents..."
            aria-label="Search company knowledge base"
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchRounded color="action" /></InputAdornment>,
              sx: { bgcolor: "#FFFFFF", borderRadius: 2, minHeight: 58 },
            }}
          />
          <Button type="submit" variant="contained" startIcon={<SearchRounded />}
            disabled={!search.trim()}
            sx={{ mt: 2, px: 3, py: 1.2, borderRadius: 2, textTransform: "none",
              bgcolor: "#2F80ED", "&:hover": { bgcolor: "#246BC9" } }}>
            Search knowledge base
          </Button>
        </Box>
      </Paper>

      <Box>
        <Typography variant="h6" fontWeight={650} color="#19283E" mb={2}>
          Explore your knowledge base
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {["HR policies", "Payroll", "Employee benefits", "Leave and holidays"].map((category) => (
            <Chip key={category} label={category} variant="outlined"
              sx={{ bgcolor: "#FFFFFF", borderColor: "#DCE3ED", color: "#526176" }} />
          ))}
        </Stack>
      </Box>

      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: "1px dashed #D5DDE8",
        bgcolor: "#FFFFFF", textAlign: "center" }}>
        <Box sx={{ width: 52, height: 52, mx: "auto", mb: 1.5, borderRadius: 2,
          display: "grid", placeItems: "center", bgcolor: "#EEF4FD", color: "#2F80ED" }}>
          <DescriptionOutlined />
        </Box>
        <Typography fontWeight={600} color="#19283E" gutterBottom>
          Your search results will appear here
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Enter a question above to find relevant information in your company documents.
        </Typography>
      </Paper>
    </Stack>
  );
}

export default Dashboard;
