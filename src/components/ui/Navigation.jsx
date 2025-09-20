import React from 'react';
import { Box, Typography, Link } from '@mui/material';

const Navigation = () => {
  const menuItems = ['홈', '소개', '상품', '연락처', '설정'];

  return (
    <Box
      sx={{
        width: '100%',
        height: '60px',
        backgroundColor: '#2d3748',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 30px',
        boxSizing: 'border-box',
      }}
    >
      {/* 로고 박스 */}
      <Box>
        <Typography
          variant="h6"
          sx={{
            color: 'white',
            fontWeight: 'bold',
            fontSize: '20px',
            cursor: 'pointer',
          }}
        >
          MyWebsite
        </Typography>
      </Box>

      {/* 메뉴들 박스 */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
        }}
      >
        {menuItems.map((item, index) => (
          <Link
            key={index}
            href="#"
            sx={{
              color: '#a0aec0',
              fontSize: '16px',
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'color 0.3s ease',
              '&:hover': {
                color: 'white',
              },
            }}
          >
            {item}
          </Link>
        ))}
      </Box>
    </Box>
  );
};

export default Navigation;