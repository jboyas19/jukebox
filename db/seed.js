import client from "./client.js";

await client.connect();

await client.query(`
  INSERT INTO tracks (name, duration_ms) VALUES
  ('Track 1', 180000), ('Track 2', 190000), ('Track 3', 200000),
  ('Track 4', 210000), ('Track 5', 220000), ('Track 6', 230000),
  ('Track 7', 240000), ('Track 8', 250000), ('Track 9', 260000),
  ('Track 10', 270000), ('Track 11', 180500), ('Track 12', 190500),
  ('Track 13', 200500), ('Track 14', 210500), ('Track 15', 220500),
  ('Track 16', 230500), ('Track 17', 240500), ('Track 18', 250500),
  ('Track 19', 260500), ('Track 20', 270500);

  INSERT INTO playlists (name) VALUES
  ('Workout'), ('Chill'), ('Driving'), ('Focus'), ('Party'),
  ('Morning'), ('Night'), ('Sad'), ('Happy'), ('Favorites');

  INSERT INTO playlists_tracks (playlist_id, track_id) VALUES
  (1,1),(1,2),(2,3),(2,4),(3,5),(3,6),(4,7),(4,8),
  (5,9),(5,10),(6,11),(7,12),(8,13),(9,14),(10,15);
`);

console.log("Seeded!");

await client.end();
