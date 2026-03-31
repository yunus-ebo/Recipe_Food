import express from "express";
import { ENV } from "./config/env.js";
import { db } from "./config/db.js";
import { favoritesTable } from "./db/schema.js";
import { eq } from "drizzle-orm";
import { json } from "drizzle-orm/gel-core";
import job from "./config/cron.js";
const app = express();
const PORT = ENV.PORT || 5001;

app.use(express.json());

if(ENV.NODE_ENV === "production") job.start();

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true });
});

app.post("/api/favorites", async (req, res) => {
  try {
    const { userId, rescipeId, title, image, cookTime, servings } = req.body;
    if (!userId || !rescipeId || !title) {
      return res.status(400).json({ error: "Missing rerquired fields" });
    }

    const newFavorite = await db
      .insert(favoritesTable)
      .values({
        userId,
        rescipeId,
        title,
        image,
        cookTime,
        servings,
      })
      .returning();
    res.status(201).json(newFavorite[0]);
  } catch (error) {
    console.log("Error adding favorite", error);
    res.status(500).json({ error: "something went wrong" });
  }
});

app.get("/api/favorites/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const newFavorite = await db
      .select()
      .from(favoritesTable)
      .where(eq(favoritesTable.userId, userId));
    json(newFavorite); // res.status(200) by default
  } catch (error) {
    console.log("Error fetching favorite", error);
    res.status(500).json({ error: "something went wrong" });
  }
});

app.delete("/api/favorites/:userId/:rescipeId", async (req, res) => {
  try {
    const { userId, rescipeId } = req.params;
    await db
      .delete(favoritesTable)
      .where(
        and(
          eq(favoritesTable.userId, userId),
          eq(favoritesTable.rescipeId, rescipeId),
        ),
      );
    res.status(200).json({ message: "Favorite removed successfully" });
  } catch (error) {
    console.log("Error removing favorite", error);
    res.status(500).json({ message: "something went wrong" });
  }
});

app.listen(PORT, console.log(`this port is running on port ${PORT}`));