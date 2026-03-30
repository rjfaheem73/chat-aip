import express from "express";

const app = express();
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Server is working ✅");
});

// Chat route
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        input: userMessage,
      }),
    });

    const data = await response.json();

    res.json({
      reply: data.output[0].content[0].text,
    });

  } catch (error) {
    res.json({ error: error.message });
  }
});

// PORT FIX
const PORT = 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running 🚀 on port " + PORT);
});
