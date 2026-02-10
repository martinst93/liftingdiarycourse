import { relations } from "drizzle-orm";
import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
  numeric,
  index,
  unique,
} from "drizzle-orm/pg-core";

// ── workouts ────────────────────────────────────────────────
export const workouts = pgTable(
  "workouts",
  {
    id: uuid().defaultRandom().primaryKey(),
    userId: text().notNull(),
    name: text(),
    startedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    completedAt: timestamp({ withTimezone: true }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("workouts_user_id_idx").on(t.userId)]
);

// ── exercises ───────────────────────────────────────────────
export const exercises = pgTable(
  "exercises",
  {
    id: uuid().defaultRandom().primaryKey(),
    name: text().notNull(),
    userId: text().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique("exercises_name_user_id_unique").on(t.name, t.userId)]
);

// ── workout_exercises ───────────────────────────────────────
export const workoutExercises = pgTable("workout_exercises", {
  id: uuid().defaultRandom().primaryKey(),
  workoutId: uuid()
    .notNull()
    .references(() => workouts.id, { onDelete: "cascade" }),
  exerciseId: uuid()
    .notNull()
    .references(() => exercises.id, { onDelete: "restrict" }),
  order: integer().notNull(),
});

// ── sets ────────────────────────────────────────────────────
export const sets = pgTable("sets", {
  id: uuid().defaultRandom().primaryKey(),
  workoutExerciseId: uuid()
    .notNull()
    .references(() => workoutExercises.id, { onDelete: "cascade" }),
  setOrder: integer().notNull(),
  reps: integer().notNull(),
  weight: numeric({ precision: 7, scale: 2 }),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

// ── relations ───────────────────────────────────────────────
export const workoutsRelations = relations(workouts, ({ many }) => ({
  workoutExercises: many(workoutExercises),
}));

export const exercisesRelations = relations(exercises, ({ many }) => ({
  workoutExercises: many(workoutExercises),
}));

export const workoutExercisesRelations = relations(
  workoutExercises,
  ({ one, many }) => ({
    workout: one(workouts, {
      fields: [workoutExercises.workoutId],
      references: [workouts.id],
    }),
    exercise: one(exercises, {
      fields: [workoutExercises.exerciseId],
      references: [exercises.id],
    }),
    sets: many(sets),
  })
);

export const setsRelations = relations(sets, ({ one }) => ({
  workoutExercise: one(workoutExercises, {
    fields: [sets.workoutExerciseId],
    references: [workoutExercises.id],
  }),
}));
