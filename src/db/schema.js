import { pgTable, text, integer, timestamp, serial } from "drizzle-orm/pg-core";
export const favoritesTable = pgTable("favorites", {
    id:serial("id").primaryKey(),
    userId:text("user_id").notNull(),
    rescipeId:integer("recipe_id").notNull(),
    title:text("title").notNull(),
    image:text("image"),
    cookTime:text("cook_time"),
    servings:text("sevings"),
    createdAt:timestamp("created_at").defaultNow()
});