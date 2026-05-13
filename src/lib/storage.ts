/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Game } from "../types";

const HISTORY_KEY = "nexus_play_history";
const RATINGS_KEY = "nexus_game_ratings";

export const getHistory = (): Game[] => {
  const data = localStorage.getItem(HISTORY_KEY);
  return data ? JSON.parse(data) : [];
};

export const addToHistory = (game: Game) => {
  const history = getHistory();
  const filtered = history.filter((g) => g.id !== game.id);
  const newHistory = [game, ...filtered].slice(0, 10); // Keep last 10
  localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
};

export const getRatings = (): Record<string, number> => {
  const data = localStorage.getItem(RATINGS_KEY);
  return data ? JSON.parse(data) : {};
};

export const saveRating = (gameId: string, rating: number) => {
  const ratings = getRatings();
  ratings[gameId] = rating;
  localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
};
