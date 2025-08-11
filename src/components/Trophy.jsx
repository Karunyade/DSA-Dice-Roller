import { FaTrophy } from 'react-icons/fa';

const TrophyIcon = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: window.innerWidth < 600 ? '50px' : '100px',
    width: window.innerWidth < 600 ? '50px' : '100px',
    margin: '0 auto',
    color: '#FFD700' // gold color
  }}>
    <FaTrophy size={window.innerWidth < 600 ? 80 : 120} />
  </div>
);

export default TrophyIcon;
