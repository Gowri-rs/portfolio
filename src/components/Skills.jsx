import React from 'react'
import {Box,Card,Typography,LinearProgress,} from "@mui/material";
const Skills = () => {

const mySkills = [
  { name: "HTML & CSS", value: 80 },
  { name: "JavaScript", value: 75 },
  { name: "React.js", value: 70 },
  { name: "Node.js", value: 65 },
  { name: "MongoDB", value: 60 },
];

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
      <Card sx={{ p: 4, borderRadius: 4, boxShadow: 4, textAlign: "center" , width: "300px" }}>
        <Typography variant="h6" gutterBottom>
                Skills
              </Typography>

              {mySkills.map((skill, index) => (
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
              </Card>
    </Box>
  )
}

export default Skills