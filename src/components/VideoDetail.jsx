import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ReactPlayer from "react-player";
import { Box, Typography } from "@mui/material";
import { fetchFromAPI } from "../utils/fetchData";

const VideoDetail = () => {
  const { id } = useParams();
  const [videoDetail, setVideoDetail] = useState(null);

  useEffect(() => {
    fetchFromAPI(`videos?part=snippet,statistics&id=${id}`).then((data) =>
      setVideoDetail(data.items[0])
    );
  }, [id]);

  if (!videoDetail) return "Loading...";

  return (
    <Box minHeight="95vh">
      <ReactPlayer url={`https://www.youtube.com/watch?v=${id}`} className="react-player" controls />
      <Typography color="#fff" variant="h5" fontWeight="bold" p={2}>
        {videoDetail.snippet.title}
      </Typography>
      <Typography color="gray" px={2}>
        {videoDetail.snippet.channelTitle}
      </Typography>
    </Box>
  );
};

export default VideoDetail;
