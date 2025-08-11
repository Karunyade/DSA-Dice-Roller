// AlgoPetToggleCard.js
import React, { useState } from 'react';
import { Box, Typography, Card, Switch } from '@mui/material';

const YellowSwitch = ({ checked, onChange }) => (
  <Switch
    checked={checked}
    onChange={onChange}
    sx={{
      '& .MuiSwitch-switchBase.Mui-checked': {
        color: '#fbc02d',
      },
      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
        backgroundColor: '#fbc02d',
      },
    }}
  />
);

const AlgoPetToggleCard = () => {
  const [enabled, setEnabled] = useState(false);

  const withoutAlgoPet = {
    title: '😩 You without AlgoPet',
    points: [
      'Why can’t I stay consistent?',
      'I did 100 problems... why can’t I solve this one?',
      'I saw this before... but what was the approach?',
      'Forgot to solve a problem again... guilt hits at midnight.',
      'Frustration builds. You doubt yourself. You stop.'
    ]
  };

  const withAlgoPet = {
    title: '🚀 You + AlgoPet',
    points: [
      '📌 Stay consistent with your cheer-up coding buddy',
      '🧠 Code less, remember more through spaced repetition',
      '🔥 Solving by algorithm & confidence help you retain',
      '📞 Your buddy pings right when it’s grind time',
      '🧩 Learn patterns with smart flashcards'
    ]
  };

  const content = enabled ? withAlgoPet : withoutAlgoPet;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
         From Stuck to Unstoppable
        </Typography>
        <YellowSwitch checked={enabled} onChange={() => setEnabled(!enabled)} />
      </Box>

      <Card sx={{ p: 2, backgroundColor: '#fffde7', borderRadius: '12px', boxShadow: 2 }}>
        <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
          {content.title}
        </Typography>
        <Box 
          component="ul" 
          sx={{ 
            pl: 0, 
            m: 0, 
            listStyleType: 'none',
            '& li': {
              position: 'relative',
              paddingLeft: '16px',
              marginBottom: '8px',
              '&:before': {
                content: '"•"',
                position: 'absolute',
                left: '0',
                color: '#555'
              }
            }
          }}
        >
          {content.points.map((point, idx) => (
            <Typography
              key={idx}
              component="li"
              sx={{ 
                fontSize: { xs: '13px', sm: '14px' }, 
                color: '#555', 
                textAlign: 'left',
                lineHeight: 1.4
              }}
            >
              {point}
            </Typography>
          ))}
        </Box>
      </Card>
    </Box>
  );
};

export default AlgoPetToggleCard;
