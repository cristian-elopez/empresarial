import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

function Stock() {
  return (
    <Box sx={{ width: "100%" }}>
      <Outlet />
    </Box>
  );
}

export default Stock;
