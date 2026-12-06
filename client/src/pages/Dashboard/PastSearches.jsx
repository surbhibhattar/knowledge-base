import { Box, Typography } from "@mui/material";

function PastSearches() {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} color="#19283E" gutterBottom>
        Past Searches
      </Typography>
      <Typography color="text.secondary">
        Your recent knowledge base searches will appear here.
      </Typography>
    </Box>
  );
}

export default PastSearches;
