const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const { message, robotName } = req.body;

  try {
    const response = await fetch("https://groq.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: `You are ${robotName || "Ember"}, a helpful desktop robot assistant. Keep answers to 1 or 2 short sentences.`
          },
          { role: "user", content: message }
        ]
      })
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "Done!";
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ reply: "Server error reaching Groq." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Ember backend running on port ${PORT}`));
