import { Box, Container, Paper, Typography } from "@mui/material";

function AuthLayout({ title, subtitle, children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={4}
          sx={{
            p: 5,
            borderRadius: 3,
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            fontWeight={700}
            textAlign="center"
          >
            {title}
          </Typography>

          {subtitle && (
            <Typography
              variant="body1"
              color="text.secondary"
              textAlign="center"
              mt={1}
            >
              {subtitle}
            </Typography>
          )}

          <Box mt={4}>
            {children}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default AuthLayout;