import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/api/movies", async (req, res) => {
  const options = {
    method: 'GET',
    url: 'https://imdb232.p.rapidapi.com/search/byCategory',
    params: { limit: '25', category: 'MOVIE' },
    headers: {
      'x-rapidapi-key': 'e52dbeea43mshdc78e386a385905p136806jsnb95deb2...',
      'x-rapidapi-host': 'imdb232.p.rapidapi.com'
    }
  };

  try {
    const response = await axios.request(options);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
