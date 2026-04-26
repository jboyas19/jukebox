import express from "express";
import client from "./db/client.js";

const app = express();
app.use(express.json());

/* TRACKS */

// GET /tracks
app.get("/tracks", async (req, res, next) => {
  try {
    const { rows } = await client.query("SELECT * FROM tracks;");
    res.send(rows);
  } catch (err) {
    next(err);
  }
});

// GET /tracks/:id
app.get("/tracks/:id", async (req, res, next) => {
  try {
    const { rows } = await client.query(
      "SELECT * FROM tracks WHERE id=$1;",
      [req.params.id]
    );

    if (!rows[0]) return res.status(404).send({ error: "Not found" });

    res.send(rows[0]);
  } catch (err) {
    next(err);
  }
});

/* PLAYLISTS */

// GET /playlists
app.get("/playlists", async (req, res, next) => {
  try {
    const { rows } = await client.query("SELECT * FROM playlists;");
    res.send(rows);
  } catch (err) {
    next(err);
  }
});

// POST /playlists
app.post("/playlists", async (req, res, next) => {
  try {
    const { name } = req.body;

    const { rows } = await client.query(
      "INSERT INTO playlists(name) VALUES($1) RETURNING *;",
      [name]
    );

    res.status(201).send(rows[0]);
  } catch (err) {
    next(err);
  }
});

// GET /playlists/:id
app.get("/playlists/:id", async (req, res, next) => {
  try {
    const { rows } = await client.query(
      "SELECT * FROM playlists WHERE id=$1;",
      [req.params.id]
    );

    if (!rows[0]) return res.status(404).send({ error: "Not found" });

    res.send(rows[0]);
  } catch (err) {
    next(err);
  }
});

// GET /playlists/:id/tracks
app.get("/playlists/:id/tracks", async (req, res, next) => {
  try {
    const { rows } = await client.query(`
      SELECT tracks.*
      FROM tracks
      JOIN playlists_tracks
      ON tracks.id = playlists_tracks.track_id
      WHERE playlists_tracks.playlist_id = $1;
    `, [req.params.id]);

    res.send(rows);
  } catch (err) {
    next(err);
  }
});

// POST /playlists/:id/tracks
app.post("/playlists/:id/tracks", async (req, res, next) => {
  try {
    const { trackId } = req.body;

    const { rows } = await client.query(`
      INSERT INTO playlists_tracks (playlist_id, track_id)
      VALUES ($1, $2)
      RETURNING *;
    `, [req.params.id, trackId]);

    res.status(201).send(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default app;