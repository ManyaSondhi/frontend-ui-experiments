import {
  Button,
  TextField,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

function ComponentName() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #89f7fe, #66a6ff)",
      }}
    >
      <Card
        sx={{
          width: 380,
          borderRadius: 4,
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
          backgroundColor: "#ffffff",
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h4"
            fontWeight="700"
            textAlign="center"
            mb={1}
            color="#1a1a1a"
          >
            Welcome Back
          </Typography>

          <Typography
            variant="body1"
            textAlign="center"
            color="text.secondary"
            mb={3}
          >
            Please enter your details
          </Typography>

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            variant="outlined"
            sx={{
              backgroundColor: "#f9fafb",
              borderRadius: 2,
            }}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            variant="outlined"
            sx={{
              backgroundColor: "#f9fafb",
              borderRadius: 2,
            }}
          />

          <Button
            fullWidth
            size="large"
            sx={{
              mt: 3,
              py: 1.3,
              borderRadius: 3,
              background: "linear-gradient(90deg, #4facfe, #00f2fe)",
              color: "#fff",
              fontWeight: "bold",
              textTransform: "none",
              fontSize: "16px",
              boxShadow: "0 8px 20px rgba(79,172,254,0.4)",
              "&:hover": {
                background: "linear-gradient(90deg, #00f2fe, #4facfe)",
              },
            }}
          >
            Login
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default ComponentName;
