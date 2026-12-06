import { Box, Typography } from "@mui/material";

function UploadDocument() {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} color="#19283E" gutterBottom>
        Upload Document
      </Typography>
      <Typography color="text.secondary">
        Document upload, category selection, and file validation will be implemented here.
      </Typography>
    </Box>
  );
}

export default UploadDocument;
