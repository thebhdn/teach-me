# Workout Log Format

`./workouts/LOG.md` tracks every topic the user trains and when it is due again. Create it lazily, on the first workout.

## Template

```md
# Workout Log

## Due

| Topic | Last done | Result | Next due |
|---|---|---|---|
| func types in Go | 2026-10-18 | 3/5 sets, weak on closures | 2026-10-21 |

## History

### 2026-10-18 - func types in Go ([workout](./0001-func-types-in-go.html))

- Warm-up: 1/3 recalled
- Sets: 3/5 done without hints
- Weak spots: loop variable capture in closures
```

## Spacing

Pick the next due date from the result:

- Struggled (less than half the sets done): repeat in 1 day.
- Mostly fine: double the previous gap (start at 3 days).
- Clean run with no hints: triple the previous gap, up to 2 months.

Keep the `Due` table sorted by `Next due`, earliest first.

## Rules

- One row per topic in `Due`. Update the row, don't add a new one.
- History entries are short. Weak spots must be specific enough to build the next workout's sets from.
