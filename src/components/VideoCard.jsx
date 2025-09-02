// src/components/VideoCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Typography, Card, CardContent, CardMedia } from "@mui/material";

const VideoCard = ({ video: { id: { videoId }, snippet } }) => {
  if (!snippet) return 'Loading...';

  return (
    <Card
      sx={{
        width: { xs: "100%", sm: "358px", md: "320px" },
        boxShadow: "none",
        borderRadius: '10px', /* Add rounded corners to the card */
        backgroundColor: "#1e1e1e",
        transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
        '&:hover': {
          transform: "scale(1.03)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
          cursor: "pointer",
        },
      }}
    >
      <Link to={videoId ? `/video/${videoId}` : "#"}>
        <CardMedia
          image={snippet?.thumbnails?.high?.url}
          alt={snippet?.title}
          sx={{
            width: "100%",
            height: 180,
            objectFit: "cover",
            borderTopLeftRadius: '10px',
            borderTopRightRadius: '10px',
          }}
        />
      </Link>
      <CardContent sx={{ backgroundColor: "#1e1e1e", height: "106px", p: 1.5 }}>
        <Link to={videoId ? `/video/${videoId}` : "#"}>
          <Typography variant="subtitle1" fontWeight="bold" color="#fff" sx={{ lineHeight: 1.3 }}>
            {snippet?.title.slice(0, 60)}
            {snippet?.title.length > 60 ? "..." : ""}
          </Typography>
        </Link>
        <Link to={snippet?.channelId ? `/channel/${snippet?.channelId}` : "#"}>
          <Typography variant="subtitle2" color="#aaa" sx={{ mt: 0.5, '&:hover': { color: '#fff' } }}>
            {snippet?.channelTitle}
          </Typography>
        </Link>
      </CardContent>
    </Card>
  );
};

export default VideoCard;