// src/components/ChannelDetail.jsx
import React from "react";
import { Box, Typography } from "@mui/material";

const ChannelDetail = () => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="90vh"
    >
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Channel Detail Page
      </Typography>
      <Typography variant="body1">
        Here you can show channel info, banner, and videos.
      </Typography>
    </Box>
  );
};

export default ChannelDetail;
