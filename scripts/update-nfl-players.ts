import * as fs from "node:fs";

const MS_24H = 24 * 60 * 60 * 1000;
const NFL_PLAYERS_FILE = "src/data/nfl-players.json";
const SLEEPER_API_URL = "https://api.sleeper.app/v1";

interface Players {
  updated_at: string;
  players: object;
}

const formatDuration = (ms: number): string => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}h ${minutes}m ${seconds}s`;
};

const main = async () => {
  const data = await fs.promises.readFile(NFL_PLAYERS_FILE, "utf-8");
  const playersData = JSON.parse(data) as Players;
  const updatedAt = new Date(playersData.updated_at);
  const elapsed = Date.now() - updatedAt.getTime();
  if (elapsed < MS_24H) {
    const remaining = formatDuration(MS_24H - elapsed);
    console.error(
      `Players can only be updated every 24 hours. Retry in: ${remaining}`,
    );
    process.exit(1);
  }

  console.info("Updating NFL players...");
  const response = await fetch(`${SLEEPER_API_URL}/players/nfl`, {
    method: "GET",
  });
  const playersJSON = await response.json();
  const updatedPlayersRaw: Players = {
    updated_at: new Date().toJSON(),
    players: playersJSON,
  };

  await fs.promises.writeFile(
    NFL_PLAYERS_FILE,
    JSON.stringify(updatedPlayersRaw, null, 2),
    "utf-8",
  );
};

main();
