import { useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import {
  CloudUploadOutlined,
  PictureAsPdfOutlined,
  DeleteOutlineOutlined
} from "@mui/icons-material";


const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_FILE_SIZE_LABEL = "10 MB";

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isPdf(file) {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

function UploadDocument() {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const addFiles = (fileList) => {
    const incomingFiles = Array.from(fileList || []);
    const validFiles = [];
    const fileErrors = [];

    incomingFiles.forEach((file) => {
      if (!isPdf(file)) {
        fileErrors.push(`${file.name}: Only PDF files are supported.`);
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        fileErrors.push(`${file.name}: File exceeds the ${MAX_FILE_SIZE_LABEL} limit.`);
        return;
      }

      validFiles.push(file);
    });

    setFiles((currentFiles) => {
      const existingKeys = new Set(
        currentFiles.map((file) => `${file.name}-${file.size}-${file.lastModified}`)
      );

      const uniqueFiles = validFiles.filter((file) => {
        const key = `${file.name}-${file.size}-${file.lastModified}`;
        if (existingKeys.has(key)) return false;
        existingKeys.add(key);
        return true;
      });

      return [...currentFiles, ...uniqueFiles];
    });
    setErrors(fileErrors);
  };

  const handleFileChange = (event) => {
    addFiles(event.target.files);
    // Reset the input so the same file can be selected again after removal.
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  };

  const removeFile = (fileToRemove) => {
    setFiles((currentFiles) =>
      currentFiles.filter((file) => file !== fileToRemove)
    );
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" fontWeight={700} color="#19283E" gutterBottom>
          Upload documents
        </Typography>
        <Typography color="text.secondary">
          Add PDF documents to your company knowledge base.
        </Typography>
      </Box>

      <Paper
        elevation={0}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsDragging(false);
          }
        }}
        onDrop={handleDrop}
        sx={{
          p: { xs: 3, sm: 5 },
          border: "2px dashed",
          borderColor: isDragging ? "#2F80ED" : "#D5DDE8",
          borderRadius: 3,
          bgcolor: isDragging ? "#F0F6FF" : "#FFFFFF",
          textAlign: "center",
          transition: "all 150ms ease",
        }}
      >
        <Box
          sx={{
            width: 60,
            height: 60,
            mx: "auto",
            mb: 2,
            display: "grid",
            placeItems: "center",
            borderRadius: 2,
            bgcolor: "#EEF4FD",
            color: "#2F80ED",
          }}
        >
          <CloudUploadOutlined sx={{ fontSize: 32 }} />
        </Box>

        <Typography variant="h6" fontWeight={650} color="#19283E" gutterBottom>
          Drag and drop your PDF files here
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3.5}>
          or choose files from your device
        </Typography>
        <Box sx={
          {
            mt: 2,
            mb: 2
          }
        }>
          <Button
            variant="contained"
            onClick={() => inputRef.current?.click()}
            startIcon={<CloudUploadOutlined />}
            sx={{
              px: 3,
              py: 1.1,
              borderRadius: 2,
              textTransform: "none",
              bgcolor: "#2F80ED",
              "&:hover": { bgcolor: "#246BC9" },
            }}
          >
            Browse files
          </Button>
        </Box>

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          multiple
          hidden
          onChange={handleFileChange}
          aria-label="Choose PDF documents"
        />

        <Typography variant="caption" display="block" color="text.secondary" mt={2}>
          PDF files only · Maximum file size: {MAX_FILE_SIZE_LABEL} per file
        </Typography>
      </Paper>

      {errors.length > 0 && (
        <Stack spacing={1}>
          {errors.map((error, index) => (
            <Alert key={`${error}-${index}`} severity="error">
              {error}
            </Alert>
          ))}
        </Stack>
      )}

      <Box>
        <Stack
          direction="row"
          alignItems="baseline"
          justifyContent="space-between"
          mb={1.5}
          style={{alignItems: "center", justifyContent: "space-between"}}
        >
          <Typography
            component="span"
            variant="h6"
            fontWeight={650}
            color="#19283E"
          >
            Selected files
          </Typography>

          <Typography
            component="span"
            variant="body2"
            color="text.secondary"
          >
            {files.length} {files.length === 1 ? "file" : "files"}
          </Typography>
        </Stack>
        {files.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: 3,
              border: "1px solid #E8ECF2",
              borderRadius: 2,
              bgcolor: "#FFFFFF",
              textAlign: "center",
            }}
          >
            <Typography variant="body2" color="text.secondary">
              No files selected yet.
            </Typography>
          </Paper>
        ) : (
          <Stack spacing={1}>
            {files.map((file) => (
              <Paper
                key={`${file.name}-${file.size}-${file.lastModified}`}
                elevation={0}
                sx={{
                  p: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  border: "1px solid #E8ECF2",
                  borderRadius: 2,
                  bgcolor: "#FFFFFF",
                }}
              >
                <PictureAsPdfOutlined sx={{ color: "#D14343", fontSize: 28 }} />
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography fontWeight={600} color="#19283E" noWrap>
                    {file.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatFileSize(file.size)}
                  </Typography>
                </Box>
                <IconButton
                  aria-label={`Remove ${file.name}`}
                  onClick={() => removeFile(file)}
                  size="small"
                >
                  <DeleteOutlineOutlined />
                </IconButton>
              </Paper>
            ))}
          </Stack>
        )}
      </Box>

      <Typography variant="caption" color="text.secondary">
        Files are selected locally in this step. Uploading and saving them to the
        knowledge base will be connected when the upload API is implemented.
      </Typography>
    </Stack>
  );
}

export default UploadDocument;
