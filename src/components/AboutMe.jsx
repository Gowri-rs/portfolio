import React from "react";
import {Avatar,Box,Card,CardContent,Typography,Grid,LinearProgress,Chip, Stack} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const skills = [
  { name: "HTML & CSS", value: 80 },
  { name: "JavaScript", value: 75 },
  { name: "React.js", value: 70 },
  { name: "Node.js", value: 65 },
  { name: "MongoDB", value: 60 },
];

const AboutMe = () => {
  return (
    <>
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f5f7fa",
        p: 3,
      }}
    >
      <Card sx={{ maxWidth: 900, width: "100%", borderRadius: 4, boxShadow: 4 }}>
        <CardContent>
          <Grid container spacing={4} alignItems="center">

            {/* LEFT SIDE */}
   <Grid item xs={12} md={4} textAlign="center">
  <Avatar
    src="https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg"
    sx={{
      width: 150,
      height: 150,
      margin: "auto",
      border: "4px solid #1976d2",
    }}
  />

  <Typography variant="h5" mt={2} fontWeight="bold">
    Gowri R S
  </Typography>

  <Chip label="Full Stack Developer" color="primary" sx={{ mt: 1 }} />

  {/* CONTACT SECTION */}
  <Stack spacing={1} mt={2} alignItems="center">

    <Stack direction="row" spacing={1} alignItems="center">
      <PhoneIcon fontSize="small" color="primary" />
      <Typography
        component="a"
        href="tel:9400889087"
        sx={{ textDecoration: "none", color: "text.secondary" }}
      >
        9400XXXXXX
      </Typography>
    </Stack>

    <Stack direction="row" spacing={1} alignItems="center">
      <EmailIcon fontSize="small" color="primary" />
      <Typography
        component="a"
        href="mailto:gowri@gmail.com"
        sx={{ textDecoration: "none", color: "text.secondary" }}
      >
        gowriXXXXX@gmail.com
      </Typography>
    </Stack>

  </Stack>
</Grid>


            {/* RIGHT SIDE */}
            <Grid item xs={12} md={8}>
              <Typography variant="h6" gutterBottom>
                About Me
              </Typography>

              <Typography color="text.secondary" mb={2}>
                Hi, I'm <b>Gowri</b>, a passionate Full Stack Developer. I love
                building responsive front-end interfaces and designing robust
                backend systems using the MERN stack. I enjoy solving problems
                and continuously learning new technologies to create
                user-friendly applications.
              </Typography>

              <Typography variant="h6" gutterBottom>
                Skills
              </Typography>

              {skills.map((skill, index) => (
                <Box key={index} mb={2}>
                  <Typography variant="body2" fontWeight="bold">
                    {skill.name}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={skill.value}
                    sx={{
                      height: 8,
                      borderRadius: 5,
                      mt: 0.5,
                    }}
                  />
                </Box>
              ))}

            </Grid>

          </Grid>
        </CardContent>
      </Card>
    </Box>
    
</>
  );
};

export default AboutMe;