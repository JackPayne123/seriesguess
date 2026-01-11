# SeriesGuess - Project Specification

A daily TV show guessing game inspired by Wordle, where players identify shows from their episode rating patterns (like SeriesGraph grids).

## Goals

### Primary Goals
1. **Daily engagement** - One puzzle per day that all players share, creating social discussion
2. **Pattern recognition gameplay** - Test players' knowledge of TV show rating "signatures"
3. **Progressive difficulty** - Start with minimal info, reveal more with each wrong guess
4. **Shareable results** - Wordle-style emoji grids for social sharing

### Secondary Goals
- Practice mode for unlimited play
- Statistics tracking (streaks, win rate, guess distribution)
- Mobile-friendly responsive design
- Zero backend required (static hosting on GitHub Pages/Netlify)

### Success Metrics
- Players can identify shows from rating patterns alone
- Game is completable in under 2 minutes
- Share feature drives viral growth
- Daily return rate for streak maintenance

---

## Knowledge Gained

### SeriesGraph Data Structure
- Episode ratings displayed as grid: rows = episodes, columns = seasons
- Ratings from IMDb (1-10 scale, one decimal)
- Color-coded by quality tier
- Shows have varying structures:
  - Short miniseries: 1 season, 5-10 episodes (Chernobyl)
  - Standard dramas: 5-7 seasons, 10-13 episodes (Breaking Bad)
  - Long-running sitcoms: 9+ seasons, 20+ episodes (The Simpsons, Friends)
  - Streaming shows: variable episode counts per season

### Distinctive Rating Patterns
Shows have recognizable "signatures":
- **Consistent excellence**: Breaking Bad (all green, finale spike)
- **Gradual decline**: The Simpsons (green early seasons, orange/yellow later)
- **Finale crash**: Game of Thrones (S8 dramatic drop)
- **Steady quality**: Friends (consistent good ratings throughout)
- **Perfect miniseries**: Chernobyl (all 9.4+ with 9.9 finale)

### Data Sources
- **TMDB API**: Free, requires API key, has episode ratings + metadata
- **IMDb**: Primary rating source (TMDB aggregates from IMDb)
- **JustWatch**: "Where to watch" data (streaming availability)

---

## Current Codebase

### File Structure
```
seriesgraph_game/
├── index.html      # Game UI (5.8 KB)
├── style.css       # Styling (10 KB)
├── game.js         # Game logic + mock data (29 KB)
└── SPEC.md         # This file
```

### index.html
- Header with title, mode toggle, help button, stats button
- Info bar showing seasons count + average rating (+ progressive hints)
- Rating grid container
- Feedback container for guess history
- Search input with autocomplete dropdown
- Guess button + remaining guesses counter
- Three modals: result, help, stats

### style.css
- Dark theme (Wordle-inspired)
- 8-tier color scheme for ratings
- Responsive grid sizing
- Autocomplete dropdown styling
- Modal layouts
- Animations for reveal and shake

### game.js
**State Management:**
- `gameState` object tracks mode, target show, guesses, reveal level, game status

**Core Functions:**
- `renderGrid()` - Draws episode grid with current reveal state
- `getRatingTier()` - Maps rating to color tier
- `setupAutocomplete()` - Search with keyboard navigation
- `makeGuess()` - Validates guess, updates state, checks win/lose
- `showFeedback()` - Displays Wordle-style comparison arrows
- `getDailyPuzzleIndex()` - Seeded random from date string

**Mock Data:**
8 shows included for testing:
1. Breaking Bad (5 seasons, 9.5 avg)
2. The Simpsons (8 seasons sample, 8.6 avg)
3. Game of Thrones (8 seasons, 9.2 avg)
4. The Office (9 seasons, 9.0 avg)
5. Stranger Things (4 seasons, 8.7 avg)
6. Friends (10 seasons, 8.9 avg)
7. Chernobyl (1 season, 9.4 avg)
8. The Wire (5 seasons, 9.3 avg)

---

## Rating Tier System

| Tier | Rating Range | Color | Hex Code |
|------|-------------|-------|----------|
| Diamonds | 9.8+ | Cyan | `#00d4ff` |
| Absolute Cinema | 9.5-9.7 | Gold | `#ffd700` |
| Awesome | 9.0-9.4 | Dark Green | `#2d7d46` |
| Great | 8.5-8.9 | Light Green | `#6ba368` |
| Good | 7.5-8.4 | Yellow-Green | `#a3c853` |
| Regular | 6.5-7.4 | Yellow | `#f5c518` |
| Bad | 5.5-6.4 | Orange | `#e89b3c` |
| Garbage | <5.5 | Red | `#dc3545` |

---

## Hint Progression System

| State | What's Revealed |
|-------|-----------------|
| Start | Grid shape (seasons x episodes) + series average rating |
| After guess 1 | Color pattern (no numbers) |
| After guess 2 | Actual rating numbers |
| After guess 3 | Genre |
| After guess 4 | Decade (2000s, 2010s, etc.) |
| After guess 5 | Review count |

**Wordle-style Feedback (every wrong guess):**
- Seasons: up/down arrow or checkmark
- Rating: up/down arrow or checkmark
- Year: up/down arrow or checkmark
- Genre: checkmark or X

---

## Next Steps

### Phase 2: Data Pipeline
1. **Create TMDB fetch script** (`scripts/fetch-shows.js`)
   - Register for TMDB API key
   - Fetch popular/top-rated TV shows
   - Get episode ratings for each season
   - Store poster URLs, synopses, metadata

2. **Curate show list** (target: 100-200 shows)
   - Filter for recognizable shows
   - Ensure distinctive rating patterns
   - Balance genres, eras, lengths
   - Separate Western TV vs anime

3. **Generate static JSON** (`data/shows.json`)
   - No runtime API calls needed
   - Include all metadata for win screen

### Phase 3: Polish
4. **Add "where to watch" links**
   - Use TMDB watch providers API
   - Or integrate JustWatch data

5. **Anime toggle**
   - Separate anime shows in data
   - Filter option in settings
   - Stored in localStorage

6. **Improve share results**
   - Better emoji representation of guess progression
   - Include game URL

### Phase 4: Deploy
7. **Set up GitHub repo**
   - Add pre-commit hooks (as per global preferences)
   - Configure GitHub Pages

8. **Custom domain** (optional)
   - seriesguess.com or similar

---

## Potential Improvements

### Gameplay Enhancements
- **Hard mode**: No hints revealed, just the grid
- **Speed mode**: Timer-based scoring
- **Multiplayer**: Head-to-head racing
- **Themed days**: Genre-specific (Comedy Monday, Drama Tuesday)
- **Streak rewards**: Visual badges for long streaks

### Visual Improvements
- **Animated reveals**: Cells flip to show colors/numbers
- **Confetti on win**: Celebration animation
- **Grid hover tooltips**: Show episode names on hover
- **Poster blur reveal**: Gradually unblur poster as hints unlock

### Data Improvements
- **More shows**: Expand to 500+ with good coverage
- **Episode names**: Show episode titles on win screen
- **Notable episodes**: Highlight famous episodes (Red Wedding, etc.)
- **Seasonal patterns**: Identify shows with distinctive season shapes

### Social Features
- **Daily leaderboard**: Compare with friends
- **Challenge links**: Share specific puzzles
- **Discord bot**: Play in Discord servers
- **Twitter/X integration**: Auto-post results

### Accessibility
- **Colorblind mode**: Alternative color schemes
- **Screen reader support**: ARIA labels
- **Keyboard-only navigation**: Full keyboard support

---

## Technical Debt / Known Issues

1. **No favicon** - 404 error in console
2. **Poster loading** - No fallback for failed image loads (partially handled)
3. **Timezone handling** - Daily puzzle uses local date, may differ across timezones
4. **Mobile keyboard** - Autocomplete behavior on mobile needs testing
5. **Large grids** - Shows with 20+ seasons may overflow on mobile

---

## Architecture Decisions

### Why Vanilla JS (no framework)?
- Zero build step required
- Easy to host on static hosting
- Small bundle size
- Simple to understand and modify
- No dependency updates to manage

### Why Static JSON (no API)?
- No backend costs
- Instant load times
- Works offline after initial load
- No rate limiting concerns
- Easy to version control data changes

### Why Seeded Random for Daily?
- Same puzzle for all players regardless of when they load
- No server needed to assign daily puzzle
- Deterministic from date string
- Can "time travel" for testing

---

## References

- [SeriesGraph](https://seriesgraph.com/) - Original inspiration
- [Wordle](https://www.nytimes.com/games/wordle/) - Game mechanics reference
- [TMDB API](https://developer.themoviedb.org/) - Data source
- [JustWatch](https://www.justwatch.com/) - Streaming availability

---

## Running Locally

```bash
cd /Users/jack/projects/personal/seriesgraph_game
python3 -m http.server 8080
# Open http://localhost:8080
```

---

*Last updated: January 2026*
