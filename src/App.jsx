import { Box } from '@mui/material';
import DiceRoller from './components/DiceRoller';

function App() {
  const handleRoll = () => {
    console.log("Rolled!");
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
      }}
    >
      <DiceRoller onRoll={handleRoll} />
    </Box>
  );
}

export default App;