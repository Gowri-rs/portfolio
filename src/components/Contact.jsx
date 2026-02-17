import React from "react";
import { Box, Card, CardContent, Typography, IconButton, Stack } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const Contact = () => {
  return (
    <Box
      sx={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f5f7fa",
      }}
    >
      <Card sx={{ p: 4, borderRadius: 4, boxShadow: 4, textAlign: "center" }}>
        <CardContent>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            Contact Me
          </Typography>

          <Stack spacing={2} mt={3}>

            {/* Phone */}
            <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
              <IconButton color="primary">
                <PhoneIcon />
              </IconButton>
              <Typography
                component="a"
                href="tel:9400889087"
                sx={{ textDecoration: "none", color: "text.primary" }}
              >
                9400889087
              </Typography>
            </Box>

            {/* Email */}
            <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
              <IconButton color="primary">
                <EmailIcon />
              </IconButton>
              <Typography
                component="a"
                href="mailto:gowri@gmail.com"
                sx={{ textDecoration: "none", color: "text.primary" }}
              >
                gowri@gmail.com
              </Typography>
            </Box>

          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Contact;