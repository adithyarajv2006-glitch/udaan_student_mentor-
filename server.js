
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "UDAAN server is running!"
  });
});

app.post("/api/chat", (req, res) => {
  const message = String(req.body.message || "")
    .trim()
    .toLowerCase();

  if (!message) {
    return res.status(400).json({
      reply: "Please share what is on your mind."
    });
  }

  let reply;

  if (message.includes("stress") ||
      message.includes("pressure")) {
    reply = "I understand that you are feeling pressure. Take a slow breath. Break your work into small tasks. You don't need to solve everything today.";
  } 
  else if (message.includes("career") ||
           message.includes("future")) {
    reply = "Career confusion is normal. Explore your interests, strengths and skills. Start with one career you would like to learn about.";
  } 
  else if (message.includes("anxiety") ||
           message.includes("fear")) {
    reply = "Your feelings matter. Take things slowly, practise small steps and speak with someone you trust if these feelings become difficult to manage.";
  } 
  else if (message.includes("embarrassment") ||
           message.includes("confidence")) {
    reply = "Making mistakes is part of learning. Don't let one embarrassing moment define your abilities. Give yourself another opportunity.";
  } 
  else if (message.includes("motivation")) {
    reply = "Remember: your progress matters more than perfection. Complete one small goal today. You are building your future step by step.";
  } 
  else {
    reply = "Thank you for sharing. I'm here to support your growth. Can you tell me a little more about what is troubling you?";
  }

  res.json({
    success: true,
    reply: reply
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`UDAAN running on port ${PORT}`);
});
