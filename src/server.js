const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;
const ENVIRONMENT = process.env.APP_ENV || "local";

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    application: "DeployTrack API",
    environment: ENVIRONMENT,
    status: "running"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    environment: ENVIRONMENT,
    timestamp: new Date().toISOString()
  });
});

app.get("/deployment", (req, res) => {
  res.json({
    environemt: ENVIRONMENT,
    deployment: "successful",
    version: "1.0.0"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `DeployTrack is running on port ${PORT}`
  );
});
