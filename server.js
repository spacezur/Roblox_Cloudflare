// server.js
import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const API_KEY = "YOUR_ROBLOX_API_KEY";
const UNIVERSE_ID = "YOUR_UNIVERSE_ID";
const DATASTORE_NAME = "GlobalData";

const BASE_URL = `https://apis.roblox.com/datastores/v1/universes/${UNIVERSE_ID}/standard-datastores/datastore/entries`;

app.post("/set", async (req, res) => {
  const { key, value } = req.body;
  const response = await fetch(`${BASE_URL}?datastoreName=${DATASTORE_NAME}&entryKey=${key}`, {
    method: "POST",
    headers: {
      "x-api-key": API_KEY,
      "content-type": "application/json"
    },
    body: JSON.stringify(value)
  });
  res.json({ status: response.status });
});

app.get("/get/:key", async (req, res) => {
  const response = await fetch(`${BASE_URL}/entry?datastoreName=${DATASTORE_NAME}&entryKey=${req.params.key}`, {
    headers: { "x-api-key": API_KEY }
  });
  res.json(await response.json());
});

app.listen(3000, () => console.log("Server running on port 3000"));