import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Hardcoded route database — 2 real demo pairs
const routeDatabase = {
  'durg-raipur': {
    origin: 'Durg Indira Market',
    destination: 'Raipur Shankar Nagar',
    options: [
      {
        label: 'Best Overall',
        legs: [
          { mode: 'Auto', time: '10 min', fare: 40 },
          { mode: 'Train', time: '35 min', fare: 30 },
          { mode: 'Auto', time: '12 min', fare: 45 }
        ],
        totalFare: 115,
        totalTime: '57 min',
        transfers: 2
      },
      {
        label: 'Cheapest',
        legs: [
          { mode: 'Bus', time: '18 min', fare: 15 },
          { mode: 'Train', time: '35 min', fare: 30 },
          { mode: 'Bus', time: '15 min', fare: 15 }
        ],
        totalFare: 60,
        totalTime: '1h 08m',
        transfers: 2
      },
      {
        label: 'Fastest',
        legs: [
          { mode: 'Cab', time: '8 min', fare: 70 },
          { mode: 'Train', time: '35 min', fare: 30 },
          { mode: 'Cab', time: '9 min', fare: 75 }
        ],
        totalFare: 175,
        totalTime: '52 min',
        transfers: 2
      },
      {
        label: 'Least Walking',
        legs: [
          { mode: 'Auto', time: '12 min', fare: 45 },
          { mode: 'Train', time: '35 min', fare: 30 },
          { mode: 'Auto', time: '14 min', fare: 50 }
        ],
        totalFare: 125,
        totalTime: '1h 01m',
        transfers: 2
      }
    ]
  },
  'delhi-noida': {
    origin: 'Punjabi Bagh Delhi',
    destination: 'Noida Sector 75',
    options: [
      {
        label: 'Best Overall',
        legs: [
          { mode: 'Auto', time: '8 min', fare: 35 },
          { mode: 'Metro', time: '55 min', fare: 60 },
          { mode: 'Auto', time: '10 min', fare: 40 }
        ],
        totalFare: 135,
        totalTime: '1h 13m',
        transfers: 2
      },
      {
        label: 'Cheapest',
        legs: [
          { mode: 'Bus', time: '15 min', fare: 20 },
          { mode: 'Metro', time: '55 min', fare: 60 },
          { mode: 'Bus', time: '12 min', fare: 15 }
        ],
        totalFare: 95,
        totalTime: '1h 22m',
        transfers: 2
      },
      {
        label: 'Fastest',
        legs: [
          { mode: 'Cab', time: '10 min', fare: 90 },
          { mode: 'Metro', time: '55 min', fare: 60 },
          { mode: 'Cab', time: '8 min', fare: 80 }
        ],
        totalFare: 230,
        totalTime: '1h 13m',
        transfers: 2
      },
      {
        label: 'Least Walking',
        legs: [
          { mode: 'Auto', time: '10 min', fare: 40 },
          { mode: 'Metro', time: '55 min', fare: 60 },
          { mode: 'Auto', time: '12 min', fare: 45 }
        ],
        totalFare: 145,
        totalTime: '1h 17m',
        transfers: 2
      }
    ]
  }
};

// Normalize + match user input against known route pairs
function matchRoute(origin, destination) {
  const o = origin.toLowerCase();
  const d = destination.toLowerCase();

  if ((o.includes('durg') || o.includes('indira')) &&
      (d.includes('raipur') || d.includes('shankar'))) {
    return 'durg-raipur';
  }

  if ((o.includes('punjabi') || o.includes('delhi')) &&
      (d.includes('noida'))) {
    return 'delhi-noida';
  }

  return null;
}

app.post('/api/routes', (req, res) => {
  const { origin, destination } = req.body;

  if (!origin || !destination) {
    return res.status(400).json({ error: 'Please enter both origin and destination.' });
  }

  const key = matchRoute(origin, destination);

  if (!key) {
    return res.status(404).json({
      error: "We're currently live in select pilot corridors. Try 'Durg Indira Market → Raipur Shankar Nagar' or 'Punjabi Bagh Delhi → Noida Sector 75'."
    });
  }

  res.json(routeDatabase[key]);
});

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});