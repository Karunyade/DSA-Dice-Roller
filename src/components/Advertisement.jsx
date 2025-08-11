import React from 'react';
import { Box, Button, Typography, useTheme, useMediaQuery } from '@mui/material';
import AlgoPetToggleCard from './AlgoPetToggleCard';


const Advertisement = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));


  return (
    <Box
      sx={{
        backgroundColor: '#ffffff',
        padding: isTablet ? '16px' : { xs: '16px', sm: '20px', md: '24px' },
        borderRadius: isTablet ? '8px' : { xs: '8px', sm: '12px' },
        width: '100%',
        maxWidth: isTablet ? '340px' : { xs: '100%', sm: '370px', md: '400px', lg: '450px' },
        minWidth: { xs: '280px', sm: '300px' },
        fontFamily: 'Inter, sans-serif',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        border: '1px solid #e0e0e0',
        margin: '0 auto',
        boxSizing: 'border-box'
      }}
    >

      {/* Main Heading */}
      <Typography 
        variant={isMobile ? "subtitle1" : "h6"} 
        fontWeight="bold" 
        sx={{ 
          lineHeight: 1.4, 
          mb: { xs: 1.5, sm: 2 },
          fontSize: { xs: '16px', sm: '18px', md: '20px' },
          textAlign: 'center'
        }}
      >
        DSA isn't hard. Forgetting is.
        <br />
        Crack Dream Job offers ❤️
        <br />
        <Box 
          component="span" 
          sx={{ 
            backgroundColor: '#ffe6f4', 
            px: { xs: 0.3, sm: 0.5 }, 
            py: 0.2,
            borderRadius: '4px',
            fontSize: 'inherit',
            fontWeight: 'bold'
          }}
        >
          in weeks,
        </Box>{' '}
        not years
      </Typography>

      {/* Benefits List */}
      <Box 
        component="ul" 
        sx={{ 
          mt: { xs: 1.5, sm: 2 }, 
          mb: { xs: 2, sm: 3 },
          pl: 0,
          pr: 0,
          m: 0,
          color: '#555',
          listStyleType: 'none',
          '& li': {
            position: 'relative',
            paddingLeft: '16px',
            mb: { xs: 0.7, sm: 0.9 },
            fontSize: { xs: '13px', sm: '14px', md: '15px' },
            lineHeight: 1.4,
            '&:before': {
              content: '"•"',
              position: 'absolute',
              left: '0',
              color: '#555',
              fontWeight: 'bold'
            }
          },
          textAlign:'left'
        }}
      >
        <li>
          You won't blank out in your{' '}
          <Box component="span" sx={{ fontWeight: 'bold' }}>
            next interview.
          </Box>
        </li>
        <li>Keeps you consistent, even on lazy days</li>
        <li>
          500+ Join the waitlist.{' '}
          <Box 
            component="span" 
            sx={{ 
              backgroundColor: '#ffe6f4', 
              px: { xs: 0.3, sm: 0.5 }, 
              py: 0.2,
              borderRadius: '4px', 
              fontWeight: 'bold',
              fontSize: 'inherit'
            }}
          >
            Secure your spot now?
          </Box>
        </li>
      </Box>

      {/* Call-to-Action Button */}
      <Button
        variant="outlined"
        fullWidth
        href="https://algopet-join-waitlist.vercel.app"
        sx={{
          mb: { xs: 2, sm: 3 },
          borderRadius: '999px',
          borderColor: '#e5c7f8',
          backgroundColor: '#fce9fd',
          color: '#000',
          textTransform: 'none',
          fontWeight: 'bold',
          fontSize: { xs: '13px', sm: '14px' },
          padding: { xs: '10px 16px', sm: '12px 20px' },
          minHeight: { xs: '40px', sm: '44px' },
          '&:hover': {
            backgroundColor: '#f9dfff',
            borderColor: '#d49be3',
          },
        }}
      >
        {'</>'} Get HireFast
      </Button>

      {/* Toggle Card Component */}
      <Box sx={{ width: '100%' }}>
        <AlgoPetToggleCard />
      </Box>
    </Box>
  );
};

export default Advertisement;