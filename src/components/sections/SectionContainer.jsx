import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

const SectionContainer = ({ title, description, children, sectionNumber }) => {
  return (
    <Paper elevation={2} sx={{ mb: 4 }}>
      <Box sx={{ p: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h4"
            component="h2"
            color="primary"
            sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}
          >
            <Box
              component="span"
              sx={{
                backgroundColor: 'primary.main',
                color: 'white',
                borderRadius: '50%',
                width: 32,
                height: 32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.9rem',
                fontWeight: 'bold',
              }}
            >
              {sectionNumber}
            </Box>
            {title}
          </Typography>
          {description && (
            <Typography variant="body1" color="text.secondary">
              {description}
            </Typography>
          )}
        </Box>
        {children}
      </Box>
    </Paper>
  );
};

export default SectionContainer;