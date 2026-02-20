import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
// import IconButton from '@mui/material/IconButton';

const Navbar = () => {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="sticky"
        sx={{
          background: 'linear-gradient(90deg, #988872, #bdb5a9, #948979)',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        }}
      >
        <Toolbar>

          <Typography variant="h6" component="div" sx={{color: '#393E46', flexGrow: 1, fontWeight: 'bold' }}>
            PORTFOLIO
          </Typography>

          {/* Scroll buttons */}
          <Button sx={{ color: '#393E46', fontWeight: 500 }} onClick={() => handleScroll("project")}>Projects</Button>
          <Button sx={{ color: '#393E46', fontWeight: 500 }} onClick={() => handleScroll("skills")}>Skills</Button>
          <Button sx={{ color: '#393E46', fontWeight: 500 }} onClick={() => handleScroll("contact")}>Contact</Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;