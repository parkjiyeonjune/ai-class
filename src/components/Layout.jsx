import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Layout = ({ children }) => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Typography
            variant="h1"
            component="h1"
            align="center"
            color="primary"
            sx={{ mb: 4 }}
          >
            UI Test Components
          </Typography>
          <Typography
            variant="h6"
            component="p"
            align="center"
            color="text.secondary"
            sx={{ mb: 6 }}
          >
            16개 UI 요소를 순차적으로 테스트하는 프로젝트
          </Typography>
          {children}
        </Box>
      </Container>
    </Box>
  );
};

export default Layout;