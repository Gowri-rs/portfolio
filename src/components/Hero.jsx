import React from "react";
import { Box, Typography, Button, Stack, Avatar, Grid , TextField} from "@mui/material";
import { TypeAnimation } from "react-type-animation";
import CircularProgress from "@mui/material/CircularProgress";

const Hero = () => {
  const skills = [
    { index: 1, name: "HTML", value: 80, img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { index: 2, name: "JavaScript", value: 75, img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { index: 3, name: "React", value: 70, img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { index: 4, name: "Node", value: 65, img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { index: 5, name: "MongoDB", value: 60, img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { index: 6, name: "Express", value: 60, img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  ];

  const projects = [
    {
      title: "Tomato Leaf Disease Detection",
      description: "CNN-based deep learning model for multi-class plant disease classification.",
      tech: ["Python", "TensorFlow", "OpenCV"],
      image: "https://images-ctf.baslerweb.com/dg51pdwahxgw/6DUrPe1CgaJhAION8iNUSP/ddb583f2a86808b6718e43fd78f43103/VC_Deep_Learning_Hero_3200x1800.webp",
      github: "#",
      demo: "#",
    },
    {
      title: "MERN Blog Application",
      description: "Full-stack blog with authentication, CRUD, and image upload.",
      tech: ["MongoDB", "Express", "React", "Node"],
      image: "https://media.istockphoto.com/id/1476897744/photo/closeup-of-business-woman-hand-typing-and-working-on-laptop-computer-searching-the.jpg?s=612x612&w=0&k=20&c=8OtIN-VKQ4trfJfc_oCMuOL47aN9DB88WtvQIUDF3hI=",
      github: "#",
      demo: "#",
    },
    {
      title: "Smart Highway Lamp",
      description: "Automated intensity control with fault detection system.",
      tech: ["Arduino", "IoT"],
      image: "https://www.sierrawireless.com/wp-content/uploads/2022/01/banner_blog_20180202.jpg",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <Box id="hero" sx={{ minHeight: "100vh", px: 3, py: 5, background: "linear-gradient(160deg, #ffffff, #948979)" }}>
      <Stack spacing={8} alignItems="center" sx={{ width: "100%", maxWidth: "1100px", mx: "auto" }}>

        {/* HERO ROW */}
        <Stack direction={{ xs: "column-reverse", md: "row" }} spacing={6} alignItems="center" justifyContent="center" sx={{ width: "100%" }}>
          
          {/* LEFT TEXT */}
          <Box textAlign={{ xs: "center", md: "left" }} sx={{ maxWidth: 520 }}>
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 1, color: "#393E46" }}>
              Hi, I'm Gowri 👋
            </Typography>

            <Typography variant="h5" sx={{ mb: 2, color: "#393E46" }}>
              <TypeAnimation
                sequence={["MERN Stack Developer", 2000, "React Developer", 2000, "Frontend Enthusiast", 2000]}
                speed={50}
                repeat={Infinity}
              />
            </Typography>

            <Typography color="#393E46" sx={{ mb: 2 }}>
              Passionate Full Stack Developer focused on building responsive, scalable web applications using MongoDB, Express, React, and Node.js.
            </Typography>

            <Typography variant="body2" color="#393E46" sx={{ mb: 3 }}>
              📍 Trivandrum, India &nbsp; ✉ <a href="mailto:gowrisatheesh02@gmail.com" style={{ color: "#393E46" }}>gowrisatheesh02@gmail.com</a> &nbsp; 📞 +91 9400889087
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent={{ xs: "center", md: "flex-start" }}>
              <Button variant="contained" size="large" href="/resume.pdf" sx={{ px: 4, py: 1.5, background: "#393E46" }}>Download Resume</Button>
              <Button variant="outlined" size="large" href="https://github.com/" target="_blank" sx={{ px: 3, borderColor: "#393E46", color: "#393E46" }}>GitHub</Button>
              <Button variant="outlined" size="large" href="https://linkedin.com/" target="_blank" sx={{ px: 3, borderColor: "#393E46", color: "#393E46" }}>LinkedIn</Button>
            </Stack>
          </Box>

          {/* RIGHT AVATAR */}
          <Box sx={{
            background: "linear-gradient(135deg, #DFD0B8, #948979)",
            borderRadius: "50%",
            p: 2,
            display: "inline-block",
            boxShadow: 10,
            transition: "0.3s",
            "&:hover": { transform: "scale(1.05)" }
          }}>
            <Avatar src="https://media.licdn.com/dms/image/v2/D5603AQErlSeZ_BSIiw/profile-displayphoto-crop_800_800/B56Zp9o1E9G4AM-/0/1763044449141?e=1773273600&v=beta&t=oMkTOM9KykN419LQL1T2aPoLGMDcK0zR1gq3807RHkw" sx={{ width: 240, height: 240, border: "4px solid #DFD0B8" }} />
          </Box>
        </Stack>

        {/* SKILLS */}
        <Box id="skills" textAlign="center" sx={{ width: "100%" }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: "#393E46" }}>Skills</Typography>
          <Grid container spacing={4} justifyContent="center" mt={2}>
            {skills.map((skill) => (
              <Grid item xs={6} sm={4} md={3} key={skill.index}>
                <Box textAlign="center">
                  <Box position="relative" display="inline-flex">
                    <CircularProgress variant="determinate" value={skill.value} size={100} thickness={2} sx={{ color: "#393E46" }} />
                    <Box position="absolute" inset={0} display="flex" alignItems="center" justifyContent="center">
                      <img src={skill.img} alt={skill.name} width={60} />
                    </Box>
                  </Box>
                  <Typography mt={1} fontWeight={600} sx={{ color: "#393E46" }}>{skill.name}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* PROJECTS */}
        <Box id="project" sx={{ width: "100%", mt: 10 }}>
          <Typography variant="h4" fontWeight="bold" textAlign="center" mb={5} sx={{ color: "#393E46" }}>Featured Projects</Typography>
          <Grid container spacing={4} justifyContent="center">
            {projects.map((project, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  background: "#eae2d5cc",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                  transition: "0.4s",
                  "&:hover": { transform: "translateY(-5px)", boxShadow: "0 15px 30px rgba(0,0,0,0.25)" },
                }}>
                  <Box component="img" src={project.image} alt={project.title} sx={{ width: "100%", height: 180, objectFit: "cover" }} />

                  <Box p={3}>
                    <Typography variant="h6" fontWeight="bold" sx={{ color: "#393E46" }}>{project.title}</Typography>
                    <Typography variant="body2" color="#393E46" mt={1}>{project.description}</Typography>

                    <Stack direction="row" spacing={1} flexWrap="wrap" mt={2}>
                      {project.tech.map((tech, i) => (
                        <Box key={i} sx={{ px: 1.5, py: 0.5, fontSize: 11, borderRadius: 2, bgcolor: "#c3baae" }}>{tech}</Box>
                      ))}
                    </Stack>

                    <Stack direction="row" spacing={2} mt={3}>
                      <Button fullWidth variant="outlined" size="small" sx={{ borderColor: "#393E46", color: "#393E46" }} href={project.github} target="_blank">GitHub</Button>
                      <Button fullWidth variant="contained" size="small" sx={{ background: "#393E46" }} href={project.demo} target="_blank">Live</Button>
                    </Stack>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CONTACT */}
        <Box
        id="contact"
  sx={{
    width: "100%",
    mt: 10,
    py: 8,
    px: 2,
    textAlign: "center",
    background: "#393E46",
    color: "#e4ded3",
    borderRadius: 3,
  }}
>
  <Typography variant="h4" fontWeight="bold" mb={2}>
    Let's Work Together!
  </Typography>
  <Typography variant="body1" mb={4}>
    Have a project idea or want to connect? Reach out directly.
  </Typography>

  {/* Contact Form */}
  <Box
    component="form"
    sx={{
      maxWidth: 500,
      mx: "auto",
      mb: 4,
      display: "flex",
      flexDirection: "column",
      gap: 2,
    }}
    onSubmit={(e) => {
      e.preventDefault();
      alert("Form submitted!");
    }}
  >
    <TextField
      label="Your Name"
      variant="filled"
      fullWidth
      InputProps={{ sx: { background: "#e4ded3", borderRadius: 1 } }}
    />
    <TextField
      label="Your Email"
      variant="filled"
      fullWidth
      type="email"
      InputProps={{ sx: { background: "#e4ded3", borderRadius: 1 } }}
    />
    <TextField
      label="Message"
      variant="filled"
      fullWidth
      multiline
      rows={4}
      InputProps={{ sx: { background: "#e4ded3", borderRadius: 1 } }}
    />
    <Button
      type="submit"
      variant="contained"
      sx={{ background: "#6e665b", color: "#DFD0B8", mt: 1 }}
    >
      Send Message
    </Button>
  </Box>

  {/* Contact Buttons */}
  <Stack
    direction={{ xs: "column", sm: "row" }}
    spacing={2}
    justifyContent="center"
  >
    <Button
      variant="contained"
      size="large"
      href="mailto:gowrisatheesh02@gmail.com"
      sx={{ background: "#6e665b", color: "#DFD0B8" }}
    >
      Email Me
    </Button>
    <Button
      variant="outlined"
      size="large"
      href="tel:+919400889087"
      sx={{ color: "#DFD0B8", borderColor: "#DFD0B8" }}
    >
      Call Me
    </Button>
  </Stack>
</Box>

        {/* FOOTER */}
        <Box sx={{ width: "100%", py: 4, mt: 8, textAlign: "center", background: "#393E46", color: "#DFD0B8" }}>
          <Typography variant="body2">© 2026 Gowri R S. All rights reserved.</Typography>
          <Stack direction="row" spacing={2} justifyContent="center" mt={2}>
            <a href="https://github.com/" target="_blank" style={{ color: "#948979" }}>GitHub</a>
            <a href="https://linkedin.com/" target="_blank" style={{ color: "#948979" }}>LinkedIn</a>
            <a href="https://twitter.com/" target="_blank" style={{ color: "#948979" }}>Twitter</a>
          </Stack>
        </Box>

      </Stack>
    </Box>
  );
};

export default Hero;