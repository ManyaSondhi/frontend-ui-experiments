import ComponentName from "./ComponentName";
import { Box } from "@mui/material";

function App() {
  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#2b2b2b",
      }}
    >
      <ComponentName />
    </Box>
  );
}

export default App;
