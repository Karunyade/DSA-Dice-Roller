import React, { useState, useRef, useEffect } from "react";
import { Box, Button, Typography, Modal } from "@mui/material";
import CasinoIcon from "@mui/icons-material/Casino";
import confetti from "canvas-confetti";
import Advertisement from "./Advertisement";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";
import TrophyIcon from "./Trophy";

const DSA_TOPICS = [
  "Arrays",
  "Linked List",
  "Trees",
  "Graphs",
  "DP",
  "Greedy",
  "Backtracking",
  "Heaps",
  "Stacks",
  "Queues",
];
const DIFFICULTY = ["Easy", "Medium", "Hard"];
const STARTERS = [
  "One problem a day keeps fear away.",
  "DSA isn't hard — it's just new.",
  "Even a small step brings you closer to your dreams..",
  "First solve, then evolve.",
  "Unlock your true potential with Algopet.",
];

const CTA_MESSAGES = [
  "🧠 Remember more, stress less with AlgoPet.",
  "⚡ Unlock sharp focus, every time.",
  "⏳ Build habits that stick for life.",
  "🔥 Boost your memory, boost your confidence.",
  "⏳ Motivation fades. AlgoPet keeps you moving.",
  "😓 Solving isn't enough. AlgoPet makes it stick.",
  "🎯 Your routine is broken. AlgoPet fixes it.",
];

const randomCTA = CTA_MESSAGES[Math.floor(Math.random() * CTA_MESSAGES.length)];

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const DiceRoller = ({ onRoll }) => {
  const [rolling, setRolling] = useState(false);
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState({
    topic: "",
    level: "",
    motivation: "",
  });
  const [time, setTime] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef(null);
  const [show45MinModal, setShow45MinModal] = useState(false);

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(time / 2700, 1);
  const strokeDashoffset = circumference * (1 - progress);

  useEffect(() => {
    if (time >= 2700) {
      clearInterval(timerRef.current);
      setTimerRunning(false);
      setShow45MinModal(true);
      handleConfetti();
    }
  }, [time]);

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const handleConfetti = () => {
    const duration = 1 * 1000;
    const end = Date.now() + duration;

    const colors = ["#00b5bbd3", "#ffffff", "#FFD700", "#cc00ffff"];

    const myCanvas = document.createElement("canvas");
    myCanvas.style.position = "fixed";
    myCanvas.style.top = "0";
    myCanvas.style.left = "0";
    myCanvas.style.width = "100%";
    myCanvas.style.height = "100%";
    myCanvas.style.pointerEvents = "none";
    myCanvas.style.zIndex = "9999";

    document.body.appendChild(myCanvas);

    const myConfetti = confetti.create(myCanvas, {
      resize: true,
      useWorker: true,
    });

    (function frame() {
      myConfetti({
        particleCount: 10,
        angle: 45,
        spread: 70,
        startVelocity: 45,
        gravity: -0.1,
        ticks: 100,
        origin: { x: 0, y: 1 },
        colors,
      });

      myConfetti({
        particleCount: 10,
        angle: 135,
        spread: 70,
        startVelocity: 45,
        gravity: -0.1,
        ticks: 100,
        origin: { x: 1, y: 1 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(() => {
          document.body.removeChild(myCanvas);
        }, 500);
      }
    })();
  };

  const handleRoll = () => {
    setRolling(true);
    onRoll?.();

    setTimeout(() => {
      const topic = getRandomItem(DSA_TOPICS);
      const level = getRandomItem(DIFFICULTY);
      const motivation = getRandomItem(STARTERS);
      setResult({ topic, level, motivation });

      setRolling(false);
      setOpen(true);

      setTimerRunning(true);
      clearInterval(timerRef.current);
      setTime(0);
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }, 2000);
  };

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: "#ffeda0",
        overflow: "hidden",
      }}
    >
      {/* Logo and Title - Top Left */}
      <Box
        sx={{
          position: "absolute",
          top: { xs: 8, sm: 16 },
          left: { xs: 8, sm: 16 },
          display: "flex",
          alignItems: "center",
          zIndex: 10,
          gap: { xs: 1, sm: 2 },
        }}
      >
        <img
          src="/icon.png"
          alt="Algopet Logo"
          style={{
            height: window.innerWidth < 600 ? 40 : 70,
          }}
        />
        <Typography
          variant="h3"
          sx={{
            color: "#100f0eff",
            fontWeight: "bold",
            fontSize: { xs: "1rem", sm: "1.5rem", md: "2rem", lg: "2.5rem" },
          }}
        >
          DSA Dice Roller
        </Typography>
      </Box>

      {/* Advertisement - Desktop Only */}
      <Box
        sx={{
          display: { xs: "none", md: "block" }, // Changed from sm to md
          position: "absolute",
          top: { md: 10, lg: 20 },
          right: { md: 20, lg: 20 },
          zIndex: 100,
          width: { md: "250px", lg: "350px" },
          minWidth: { md: "180px", lg: "320px" },
          maxWidth: { md: "220px", lg: "380px" },
        }}
      >
        <Advertisement />
      </Box>

      {/* Main Content Container */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: { xs: "center", md: "flex-start" },
          justifyContent: "center",
          px: { xs: 2, sm: 4, md: 6, lg: 7 },
          py: { xs: 10, sm: 8, lg: 3 },
          width: "100%",
          mx: "auto",
          ml: { xs: "auto", md: "5%", lg: "16%" },
          mr: { xs: "auto", md: "auto", lg: "auto" },
        }}
      >
        {/* Unified Layout Container */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "column" },
            alignItems: { xs: "center", md: "flex-start" },
            gap: 4,
            width: "100%",
            maxWidth: { xs: "100%", md: "600px", lg: "700px" },
          }}
        >
          {/* Icons Row - Timer and Dice */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              gap: { xs: 4, md: 12, lg: 17 },
              justifyContent: { xs: "center", md: "flex-start" },
              width: "100%",
            }}
          >
            {/* Timer Section */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: { xs: 120, md: 160, lg: 180 },
                  height: { xs: 120, md: 160, lg: 180 },
                }}
              >
                <svg width="100%" height="100%" viewBox="0 0 180 180">
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    stroke="#000000ff"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    style={{
                      transition: "stroke-dashoffset 1s linear",
                      transform: "rotate(-90deg)",
                      transformOrigin: "center",
                    }}
                  />
                </svg>
                <AccessAlarmIcon
                  sx={{
                    position: "absolute",
                    top: "17%",
                    left: "15%",
                    transform: "translate(-50%, -50%)",
                    fontSize: { xs: 80, md: 115, lg: 135 },
                    color: "#ff6f00",
                    animation: "pulse 2s ease-in-out infinite",
                  }}
                />
              </Box>
            </Box>

            {/* Dice Section */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              <CasinoIcon
                sx={{
                  fontSize: { xs: 80, md: 130, lg: 150 },
                  color: "#151311ff",
                  animation: rolling
                    ? "spin 0.5s linear infinite"
                    : "float 2s ease-in-out infinite",
                }}
              />
            </Box>
          </Box>

          {/* Buttons Row - Timer Display and Roll Button */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              gap: { xs: 2, md: 6, lg: 8 },
              justifyContent: { xs: "center", md: "flex-start" },
              width: "100%",
            }}
          >
            {/* Timer Display */}
            <Box
              sx={{
                backgroundColor: "#151311ff",
                color: "#fff",
                px: { xs: 2, md: 2.5, lg: 3 },
                py: { xs: 1, md: 1.2, lg: 1.5 },
                borderRadius: "20px",
                fontWeight: "bold",
                fontSize: { xs: "1.5rem", md: "2rem", lg: "2.5rem" },
                minWidth: { xs: "auto", md: "120px", lg: "140px" },
                textAlign: "center",
              }}
            >
              {`${String(Math.floor(time / 60)).padStart(2, "0")}:${String(
                time % 60
              ).padStart(2, "0")}`}
            </Box>

            {/* Roll Dice Button */}
            <Button
              variant="contained"
              onClick={handleRoll}
              disabled={rolling}
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "1.2rem", md: "1.5rem", lg: "1.8rem" },
                backgroundColor: "#ffffffff",
                color: "black",
                padding: { xs: "8px 16px", md: "8px 16px", lg: "10px 20px" },
                borderRadius: "20px",
                transition: "transform 0.2s",
                minWidth: { xs: "auto", md: "180px", lg: "200px" },
                "&:hover": {
                  transform: "scale(1.05)",
                  backgroundColor: "#e8e6e6ff",
                },
              }}
            >
              {rolling ? "Rolling..." : "Roll the Dice 🎲"}
            </Button>
          </Box>

          {/* Challenge Button */}
          <Button
            variant="contained"
            onClick={handleRoll}
            disabled={rolling}
            sx={{
              fontWeight: "bold",
              fontSize: { xs: "1rem", md: "1.1rem", lg: "1.2rem" },
              backgroundColor: "#ffd900ff",
              color: "#151311",
              padding: { xs: "8px 20px", md: "8px 20px", lg: "10px 25px" },
              borderRadius: "20px",
              textTransform: "none",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              maxWidth: { xs: "280px", md: "none" },
              textAlign: "center",
              alignSelf: { xs: "center", md: "flex-start" },
              "&:hover": {
                backgroundColor: "#151311",
                color: "white",
              },
            }}
          >
            Roll the dice and accept the ⏰ 45 min challenge
          </Button>

          {/* Mobile and Tablet Advertisement */}
          <Box
            sx={{
              display: { xs: "block", md: "none" }, // Changed to show on xs and sm only
              mr: 3,
              width: "100%",
              maxWidth: "350px",
              mt: 1,
            }}
          >
            <Advertisement />
          </Box>
        </Box>
      </Box>

      {/* Footer with Creator Credit */}
      <Box
        sx={{
          position: "fixed",
          bottom: { xs: 8, sm: 12 },
          left: { xs: 8, sm: 16 },
          zIndex: 50,
          fontSize: { xs: "0.8rem", sm: "0.9rem" },
          color: "#151311",
        }}
      >
        <Typography variant="body2">
          App by{" "}
          <a
            href="https://x.com/KarunyaD92456"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontWeight: "bold",
              color: "#151311",
              textDecoration: "underline",
              transition: "transform 0.2s ease-in-out",
              display: "inline-block",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Karunya
          </a>
        </Typography>
      </Box>

      {/* Modal for Results */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="result-title"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, sm: 0 },
        }}
      >
        <Box
          sx={{
            backgroundColor: "white",
            borderRadius: 2,
            boxShadow: 24,
            p: { xs: 3, sm: 4 },
            textAlign: "center",
            width: "90%",
            maxWidth: 400,
          }}
        >
          <Typography
            id="result-title"
            variant="h5"
            fontWeight="bold"
            mb={2}
            sx={{ fontSize: { xs: "1.3rem", sm: "1.5rem" } }}
          >
            Your DSA Topic 🎯
          </Typography>
          <Typography
            variant="h6"
            sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }}
          >
            <Box
              component="span"
              sx={{
                backgroundColor: "#ffe100ff",
                px: { xs: 0.3, sm: 0.5 },
                py: 0.2,
                borderRadius: "4px",
                fontSize: "inherit",
                fontWeight: "bold",
              }}
            >
              <strong>{result.topic}</strong> — <em>{result.level}</em>
              <br />
            </Box>
            <strong>😁{result.motivation}</strong>
          </Typography>

          <Button
            variant="contained"
            href="https://algopet-join-waitlist.vercel.app"
            target="_blank"
            sx={{
              mt: 3,
              backgroundColor: "#151311",
              color: "#fff",
              borderRadius: "16px",
              fontWeight: "bold",
              fontSize: { xs: "0.9rem", sm: "1rem" },
              textTransform: "none",
              px: { xs: 2, sm: 3 },
              "&:hover": {
                backgroundColor: "#ffd900ff",
                color: "black",
              },
            }}
          >
            {randomCTA}
          </Button>
        </Box>
      </Modal>

      {/* Winner modal */}
      <Modal
        open={show45MinModal}
        onClose={() => setShow45MinModal(false)}
        aria-labelledby="45min-modal"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, sm: 0 },
        }}
      >
        <Box
          sx={{
            backgroundColor: "#fff",
            borderRadius: 4,
            p: { xs: 3, sm: 4 },
            width: "90%",
            maxWidth: 500,
            boxShadow: 24,
            textAlign: "center",
          }}
        >
          <Typography
            variant="h5"
            fontWeight="bold"
            gutterBottom
            sx={{ fontSize: { xs: "1.3rem", sm: "1.5rem" } }}
          >
            🎉 Challenge Complete! 45 Minutes Done! 🎉
          </Typography>

          <TrophyIcon />

          <Typography
            variant="body1"
            sx={{
              mt: 2,
              mb: 2,
              fontSize: { xs: "0.9rem", sm: "1rem" },
            }}
          >
            Congratulations! You completed the 45-minute DSA challenge! 🏆
          </Typography>

          <Button
            variant="contained"
            onClick={() => {
              setShow45MinModal(false); // Close modal first
              handleRoll(); // Then roll the dice
            }}
            disabled={rolling}
            sx={{
              mt: 3,
              fontWeight: "bold",
              fontSize: { xs: "0.9rem", sm: "1rem" },
              borderRadius: 2,
              backgroundColor: "#151311",
              color: "#fff",
              px: { xs: 2, sm: 3 },
              "&:hover": {
                backgroundColor: "#ffd900ff",
                color: "black",
              },
            }}
          >
            Roll Again for New Challenge 🎲
          </Button>
        </Box>
      </Modal>

      {/* Styles */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }

          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

          @keyframes pulse {
            0% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.1);
              opacity: 0.8;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
    </Box>
  );
};

export default DiceRoller;
