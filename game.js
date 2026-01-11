// SeriesGuess - Daily TV Show Guessing Game

// ============================================
// MOCK DATA (will be replaced with shows.json)
// ============================================
const SHOWS_DATA = [
  {
    id: "breaking-bad",
    name: "Breaking Bad",
    year: 2008,
    endYear: 2013,
    genre: "Drama",
    network: "AMC",
    reviewCount: 2458039,
    posterUrl: "https://image.tmdb.org/t/p/w200/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    synopsis: "A high school chemistry teacher turned methamphetamine manufacturer partners with a former student to secure his family's future.",
    avgRating: 9.5,
    seasons: [
      { season: 1, episodes: [9.0, 8.5, 8.6, 8.7, 8.9, 9.2, 9.5] },
      { season: 2, episodes: [8.7, 8.5, 8.4, 8.6, 8.8, 8.5, 8.7, 8.6, 9.0, 9.2, 9.3, 9.1, 9.7] },
      { season: 3, episodes: [9.0, 8.7, 8.6, 8.9, 8.8, 9.0, 9.1, 8.9, 9.0, 9.2, 9.1, 9.2, 9.6] },
      { season: 4, episodes: [9.0, 8.9, 8.8, 9.0, 8.9, 9.1, 9.0, 9.1, 9.1, 9.4, 9.3, 9.2, 9.9] },
      { season: 5, episodes: [9.3, 9.1, 9.2, 9.1, 9.3, 9.1, 9.3, 9.5, 9.2, 9.4, 9.3, 9.5, 9.6, 9.7, 9.8, 9.9] }
    ]
  },
  {
    id: "the-simpsons",
    name: "The Simpsons",
    year: 1989,
    endYear: null,
    genre: "Animation",
    network: "FOX",
    reviewCount: 463837,
    posterUrl: "https://image.tmdb.org/t/p/w200/tubgEpjTUA7t0kejVMBsNBZDarZ.jpg",
    synopsis: "The satiric adventures of a working-class family in the misfit city of Springfield.",
    avgRating: 8.6,
    seasons: [
      { season: 1, episodes: [8.1, 7.6, 7.3, 7.6, 7.9, 7.6, 7.7, 7.6, 7.4, 7.3, 7.7, 8.3, 7.7] },
      { season: 2, episodes: [8.3, 8.2, 8.2, 8.0, 8.3, 7.9, 7.6, 8.3, 7.8, 8.8, 7.7, 8.0, 8.3, 7.4, 8.0, 7.8, 7.6, 8.1, 7.8, 8.0, 7.6, 8.0] },
      { season: 3, episodes: [8.6, 7.7, 8.2, 8.6, 8.2, 8.0, 8.5, 8.3, 8.0, 7.8, 8.5, 8.1, 7.6, 7.8, 8.2, 8.3, 7.5, 8.0, 8.2, 8.2, 8.3, 8.1, 8.1, 8.3] },
      { season: 4, episodes: [8.5, 8.1, 8.9, 8.7, 8.8, 8.2, 8.6, 8.6, 9.0, 8.3, 8.4, 9.2, 8.0, 8.1, 8.4, 8.8, 8.6, 8.5, 8.0, 8.2, 8.7, 8.5] },
      { season: 5, episodes: [8.5, 9.2, 8.1, 8.9, 8.5, 8.6, 8.0, 8.2, 8.8, 8.6, 8.2, 9.1, 8.8, 8.3, 8.0, 8.4, 8.0, 8.4, 8.5, 8.2, 8.1, 8.4] },
      { season: 6, episodes: [8.7, 8.1, 8.0, 9.2, 5.7, 8.4, 8.2, 8.5, 8.7, 9.2, 8.4, 9.0, 8.1, 8.7, 8.1, 7.6, 8.7, 8.3, 8.1, 8.0, 8.3, 8.5, 8.3, 8.1, 7.9] },
      { season: 7, episodes: [9.0, 8.3, 8.1, 8.8, 8.3, 8.3, 7.8, 9.0, 7.9, 9.1, 5.0, 8.5, 7.7, 7.8, 7.6, 7.8, 8.1, 7.6, 7.6, 7.3, 8.5, 8.7, 7.4, 8.0, 8.1] },
      { season: 8, episodes: [9.0, 8.8, 8.1, 8.1, 8.1, 7.6, 8.1, 8.7, 8.6, 7.6, 8.1, 8.3, 8.5, 8.7, 8.6, 7.8, 8.0, 8.2, 7.2, 7.6, 7.2, 8.1, 9.0, 8.3, 7.7] }
    ]
  },
  {
    id: "game-of-thrones",
    name: "Game of Thrones",
    year: 2011,
    endYear: 2019,
    genre: "Drama",
    network: "HBO",
    reviewCount: 2245891,
    posterUrl: "https://image.tmdb.org/t/p/w200/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
    synopsis: "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns.",
    avgRating: 9.2,
    seasons: [
      { season: 1, episodes: [9.1, 8.8, 8.7, 8.8, 9.1, 9.2, 9.2, 9.0, 9.6, 9.5] },
      { season: 2, episodes: [8.8, 8.7, 8.7, 9.0, 8.8, 8.8, 8.8, 8.9, 9.7, 9.4] },
      { season: 3, episodes: [8.8, 8.7, 8.8, 9.0, 8.7, 8.7, 8.8, 8.8, 9.9, 9.3] },
      { season: 4, episodes: [9.1, 9.7, 8.9, 8.8, 8.6, 9.7, 9.1, 9.6, 9.6, 9.7] },
      { season: 5, episodes: [8.5, 8.5, 8.6, 8.5, 8.4, 8.3, 8.6, 9.8, 9.4, 9.1] },
      { season: 6, episodes: [8.5, 8.4, 8.5, 8.6, 9.5, 8.4, 8.5, 8.4, 9.9, 9.9] },
      { season: 7, episodes: [8.7, 8.6, 8.5, 9.7, 8.4, 8.6, 9.4] },
      { season: 8, episodes: [7.7, 8.0, 7.5, 5.5, 6.1, 4.1] }
    ]
  },
  {
    id: "the-office",
    name: "The Office",
    year: 2005,
    endYear: 2013,
    genre: "Comedy",
    network: "NBC",
    reviewCount: 645234,
    posterUrl: "https://image.tmdb.org/t/p/w200/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg",
    synopsis: "A mockumentary sitcom about office employees at Dunder Mifflin paper company.",
    avgRating: 9.0,
    seasons: [
      { season: 1, episodes: [7.6, 8.3, 8.0, 7.7, 8.0, 7.7] },
      { season: 2, episodes: [8.3, 8.5, 8.3, 8.2, 8.0, 8.3, 8.1, 8.3, 8.2, 8.3, 8.2, 9.0, 8.1, 8.5, 8.4, 8.5, 8.3, 8.2, 8.7, 8.5, 8.4, 8.8] },
      { season: 3, episodes: [8.6, 8.5, 8.4, 8.5, 8.7, 8.0, 8.5, 8.5, 8.7, 8.4, 8.4, 8.0, 8.5, 8.2, 8.2, 8.4, 9.3, 8.4, 8.7, 8.6, 8.6, 8.4, 8.7] },
      { season: 4, episodes: [8.7, 8.3, 8.4, 8.4, 8.2, 8.3, 8.3, 8.5, 9.1, 8.5, 8.4, 8.2, 8.5, 9.3] },
      { season: 5, episodes: [8.5, 8.3, 9.7, 8.5, 8.1, 8.4, 8.1, 8.2, 8.0, 8.4, 8.1, 8.4, 9.1, 9.0, 8.0, 8.0, 8.0, 8.2, 8.3, 7.9, 8.0, 8.0, 8.2, 8.0, 8.5, 8.3] },
      { season: 6, episodes: [8.4, 8.1, 8.2, 9.3, 8.6, 8.3, 7.8, 7.9, 8.0, 8.2, 8.2, 8.2, 7.9, 7.9, 7.8, 8.1, 9.7, 8.1, 8.1, 7.8, 8.0, 7.6, 8.2, 8.1, 8.0, 8.0] },
      { season: 7, episodes: [8.2, 8.2, 8.5, 8.4, 8.1, 8.4, 8.2, 7.8, 7.8, 8.0, 7.8, 8.8, 8.1, 7.9, 8.0, 8.4, 8.2, 8.8, 8.5, 9.0, 8.9, 9.0, 8.7, 8.4, 9.8] },
      { season: 8, episodes: [7.6, 7.6, 7.7, 7.8, 7.7, 7.4, 7.7, 8.0, 7.6, 7.6, 7.6, 7.6, 7.8, 7.5, 7.7, 7.7, 7.5, 8.0, 7.7, 7.8, 8.0, 7.7, 7.8, 7.8] },
      { season: 9, episodes: [7.7, 7.8, 7.9, 7.7, 7.4, 7.6, 8.0, 7.6, 7.8, 8.0, 7.9, 7.8, 8.0, 8.5, 7.9, 7.9, 8.2, 8.4, 8.5, 8.5, 8.2, 8.2, 9.7] }
    ]
  },
  {
    id: "stranger-things",
    name: "Stranger Things",
    year: 2016,
    endYear: null,
    genre: "Sci-Fi",
    network: "Netflix",
    reviewCount: 1234567,
    posterUrl: "https://image.tmdb.org/t/p/w200/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg",
    synopsis: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments and supernatural forces.",
    avgRating: 8.7,
    seasons: [
      { season: 1, episodes: [8.6, 8.5, 8.4, 8.7, 8.5, 8.6, 8.9, 9.1] },
      { season: 2, episodes: [8.3, 8.2, 8.1, 8.3, 8.2, 8.2, 7.0, 8.6, 9.0] },
      { season: 3, episodes: [8.4, 8.3, 8.3, 8.4, 8.3, 8.4, 8.6, 9.0] },
      { season: 4, episodes: [8.7, 8.6, 8.5, 9.3, 8.5, 8.6, 9.6, 8.8, 9.8] }
    ]
  },
  {
    id: "friends",
    name: "Friends",
    year: 1994,
    endYear: 2004,
    genre: "Comedy",
    network: "NBC",
    reviewCount: 987654,
    posterUrl: "https://image.tmdb.org/t/p/w200/f496cm9enuEsZkSPzCwnTESEK5s.jpg",
    synopsis: "Six friends navigate life, love, and coffee in New York City.",
    avgRating: 8.9,
    seasons: [
      { season: 1, episodes: [8.3, 8.1, 8.0, 8.3, 8.5, 8.0, 8.8, 8.2, 8.4, 8.3, 8.3, 8.7, 8.2, 8.5, 8.2, 8.7, 8.5, 8.9, 8.3, 8.3, 8.3, 8.2, 8.6, 9.0] },
      { season: 2, episodes: [8.6, 8.4, 8.4, 8.2, 8.3, 8.2, 9.1, 8.6, 8.1, 8.1, 8.3, 9.1, 8.2, 9.0, 8.9, 8.4, 8.3, 8.1, 8.3, 8.3, 8.4, 8.3, 8.4, 8.8] },
      { season: 3, episodes: [8.3, 9.1, 8.3, 8.2, 8.2, 8.5, 8.2, 8.2, 8.6, 8.1, 8.1, 8.3, 8.2, 8.3, 8.1, 8.0, 8.5, 8.1, 8.3, 8.3, 8.2, 8.2, 8.4, 8.4, 9.1] },
      { season: 4, episodes: [8.5, 8.3, 8.2, 8.3, 8.7, 8.3, 8.4, 8.2, 8.4, 8.2, 8.4, 9.5, 8.2, 8.4, 8.2, 8.1, 8.2, 8.4, 8.3, 8.4, 8.4, 8.4, 8.7, 9.5] },
      { season: 5, episodes: [8.6, 8.5, 8.3, 8.2, 8.3, 8.4, 8.3, 9.4, 8.2, 8.3, 8.2, 8.3, 8.3, 9.7, 8.2, 8.3, 8.3, 8.3, 8.3, 8.2, 8.3, 8.2, 8.3, 8.6] },
      { season: 6, episodes: [8.6, 8.4, 8.3, 8.3, 8.4, 8.2, 8.2, 8.3, 8.4, 8.5, 8.4, 8.3, 8.3, 8.2, 8.6, 8.6, 8.5, 8.4, 8.3, 8.4, 8.4, 8.4, 8.3, 8.7, 9.1] },
      { season: 7, episodes: [8.6, 8.3, 8.2, 8.4, 8.3, 8.5, 8.4, 8.5, 8.3, 8.3, 8.3, 8.3, 8.3, 8.5, 8.6, 8.5, 8.5, 8.4, 8.3, 8.3, 8.3, 8.4, 8.7, 9.0] },
      { season: 8, episodes: [8.5, 8.5, 8.3, 8.4, 8.3, 8.3, 8.3, 8.3, 8.4, 8.3, 8.4, 8.6, 8.3, 8.3, 8.3, 8.3, 8.3, 8.3, 8.3, 8.3, 8.4, 8.4, 8.8, 8.8] },
      { season: 9, episodes: [8.4, 8.3, 8.3, 8.3, 8.3, 8.4, 8.3, 8.4, 8.4, 8.4, 8.3, 8.3, 8.3, 8.4, 8.4, 8.5, 8.4, 8.4, 8.4, 8.4, 8.3, 8.3, 8.4, 8.8] },
      { season: 10, episodes: [8.5, 8.4, 8.4, 8.4, 8.4, 8.5, 8.3, 8.4, 8.4, 8.3, 8.5, 8.5, 8.4, 8.5, 8.5, 8.4, 9.7] }
    ]
  },
  {
    id: "chernobyl",
    name: "Chernobyl",
    year: 2019,
    endYear: 2019,
    genre: "Drama",
    network: "HBO",
    reviewCount: 876543,
    posterUrl: "https://image.tmdb.org/t/p/w200/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg",
    synopsis: "The true story of the 1986 nuclear disaster in the Soviet Union and the brave men and women who made incredible sacrifices.",
    avgRating: 9.4,
    seasons: [
      { season: 1, episodes: [9.4, 9.5, 9.6, 9.6, 9.9] }
    ]
  },
  {
    id: "the-wire",
    name: "The Wire",
    year: 2002,
    endYear: 2008,
    genre: "Drama",
    network: "HBO",
    reviewCount: 345678,
    posterUrl: "https://image.tmdb.org/t/p/w200/4lbclFySvugI51fwsyxBTOm4DqK.jpg",
    synopsis: "Baltimore drug scene, seen through the eyes of drug dealers and law enforcement.",
    avgRating: 9.3,
    seasons: [
      { season: 1, episodes: [8.2, 8.1, 8.2, 8.3, 8.3, 8.3, 8.4, 8.5, 8.5, 8.6, 8.8, 9.3, 9.3] },
      { season: 2, episodes: [7.9, 8.0, 8.1, 8.2, 8.2, 8.4, 8.4, 8.4, 8.5, 8.7, 8.7, 9.1] },
      { season: 3, episodes: [8.2, 8.2, 8.3, 8.4, 8.4, 8.4, 8.5, 8.6, 8.7, 8.8, 9.5, 9.5] },
      { season: 4, episodes: [8.5, 8.5, 8.6, 8.8, 8.7, 8.6, 8.8, 8.8, 8.9, 9.0, 9.2, 9.5, 9.8] },
      { season: 5, episodes: [8.3, 8.3, 8.4, 8.4, 8.5, 8.6, 8.6, 8.7, 9.3, 9.8] }
    ]
  }
];

// ============================================
// GAME STATE
// ============================================
let gameState = {
  mode: 'daily', // 'daily' or 'practice'
  targetShow: null,
  guesses: [],
  maxGuesses: 6,
  revealLevel: 0, // 0=silhouette, 1=colors, 2=numbers, 3=genre, 4=year, 5=reviews
  gameOver: false,
  won: false,
  selectedAutocomplete: -1
};

// ============================================
// UTILITY FUNCTIONS
// ============================================
function getRatingTier(rating) {
  if (rating >= 9.8) return 'diamonds';
  if (rating >= 9.5) return 'absolute-cinema';
  if (rating >= 9.0) return 'awesome';
  if (rating >= 8.5) return 'great';
  if (rating >= 7.5) return 'good';
  if (rating >= 6.5) return 'regular';
  if (rating >= 5.5) return 'bad';
  return 'garbage';
}

function formatReviewCount(count) {
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1) + 'M';
  }
  if (count >= 1000) {
    return (count / 1000).toFixed(0) + 'K';
  }
  return count.toString();
}

function getDecade(year) {
  return Math.floor(year / 10) * 10 + 's';
}

// Seeded random for daily puzzle
function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function getDailyPuzzleIndex() {
  const today = new Date();
  const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    const char = dateString.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash) % SHOWS_DATA.length;
}

function getDayNumber() {
  const startDate = new Date('2024-01-01');
  const today = new Date();
  const diffTime = today - startDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays + 1;
}

// ============================================
// GRID RENDERER
// ============================================
function renderGrid() {
  const grid = document.getElementById('rating-grid');
  const show = gameState.targetShow;

  if (!show) return;

  // Find max episodes in any season
  const maxEpisodes = Math.max(...show.seasons.map(s => s.episodes.length));
  const numSeasons = show.seasons.length;

  // Set grid template
  grid.style.gridTemplateColumns = `auto repeat(${numSeasons}, 1fr)`;
  grid.innerHTML = '';

  // Header row with season numbers
  grid.appendChild(createLabel('')); // Empty corner
  for (let s = 1; s <= numSeasons; s++) {
    const label = createLabel(`S${s}`);
    label.classList.add('season-label');
    grid.appendChild(label);
  }

  // Episode rows
  for (let e = 0; e < maxEpisodes; e++) {
    // Episode label
    grid.appendChild(createLabel(`E${e + 1}`));

    // Rating cells for each season
    for (let s = 0; s < numSeasons; s++) {
      const season = show.seasons[s];
      const rating = season.episodes[e];

      if (rating !== undefined) {
        grid.appendChild(createCell(rating));
      } else {
        // Empty cell for seasons with fewer episodes
        const empty = document.createElement('div');
        grid.appendChild(empty);
      }
    }
  }
}

function createLabel(text) {
  const label = document.createElement('div');
  label.className = 'grid-cell grid-label';
  label.textContent = text;
  return label;
}

function createCell(rating) {
  const cell = document.createElement('div');
  cell.className = 'grid-cell';
  cell.dataset.rating = rating;

  const tier = getRatingTier(rating);

  if (gameState.revealLevel === 0) {
    // Silhouette only
    cell.classList.add('silhouette');
  } else if (gameState.revealLevel === 1) {
    // Colors only
    cell.classList.add(tier);
  } else {
    // Colors + numbers
    cell.classList.add(tier);
    cell.textContent = rating.toFixed(1);
  }

  return cell;
}

// ============================================
// INFO BAR
// ============================================
function updateInfoBar() {
  const show = gameState.targetShow;
  if (!show) return;

  // Always show season count and avg rating
  document.getElementById('season-count').textContent = show.seasons.length;
  document.getElementById('avg-rating').textContent = show.avgRating.toFixed(1);

  // Progressive hints
  const genreHint = document.getElementById('genre-hint');
  const yearHint = document.getElementById('year-hint');
  const reviewsHint = document.getElementById('reviews-hint');

  if (gameState.revealLevel >= 3) {
    genreHint.style.display = 'block';
    document.getElementById('genre-value').textContent = show.genre;
  }

  if (gameState.revealLevel >= 4) {
    yearHint.style.display = 'block';
    document.getElementById('year-value').textContent = getDecade(show.year);
  }

  if (gameState.revealLevel >= 5) {
    reviewsHint.style.display = 'block';
    document.getElementById('reviews-value').textContent = formatReviewCount(show.reviewCount);
  }
}

// ============================================
// AUTOCOMPLETE / SEARCH
// ============================================
function setupAutocomplete() {
  const input = document.getElementById('search-input');
  const list = document.getElementById('autocomplete-list');

  input.addEventListener('input', () => {
    const query = input.value.toLowerCase().trim();
    gameState.selectedAutocomplete = -1;

    if (query.length < 1) {
      list.classList.remove('active');
      list.innerHTML = '';
      updateGuessButton();
      return;
    }

    const matches = SHOWS_DATA.filter(show =>
      show.name.toLowerCase().includes(query) &&
      !gameState.guesses.includes(show.id)
    ).slice(0, 6);

    if (matches.length === 0) {
      list.classList.remove('active');
      list.innerHTML = '';
      updateGuessButton();
      return;
    }

    list.innerHTML = matches.map((show, i) => `
      <div class="autocomplete-item" data-id="${show.id}" data-index="${i}">
        <img class="autocomplete-poster" src="${show.posterUrl}" alt="" onerror="this.style.display='none'">
        <div class="autocomplete-info">
          <div class="autocomplete-name">${show.name}</div>
          <div class="autocomplete-meta">${show.year}${show.endYear ? '-' + show.endYear : '-present'} | ${show.genre}</div>
        </div>
      </div>
    `).join('');

    list.classList.add('active');

    // Click handlers
    list.querySelectorAll('.autocomplete-item').forEach(item => {
      item.addEventListener('click', () => selectShow(item.dataset.id));
    });

    updateGuessButton();
  });

  // Keyboard navigation
  input.addEventListener('keydown', (e) => {
    const items = list.querySelectorAll('.autocomplete-item');
    if (!items.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      gameState.selectedAutocomplete = Math.min(gameState.selectedAutocomplete + 1, items.length - 1);
      updateAutocompleteSelection(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      gameState.selectedAutocomplete = Math.max(gameState.selectedAutocomplete - 1, 0);
      updateAutocompleteSelection(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (gameState.selectedAutocomplete >= 0) {
        selectShow(items[gameState.selectedAutocomplete].dataset.id);
      } else if (items.length === 1) {
        selectShow(items[0].dataset.id);
      }
    } else if (e.key === 'Escape') {
      list.classList.remove('active');
    }
  });

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      list.classList.remove('active');
    }
  });
}

function updateAutocompleteSelection(items) {
  items.forEach((item, i) => {
    item.classList.toggle('selected', i === gameState.selectedAutocomplete);
  });
}

function selectShow(showId) {
  const show = SHOWS_DATA.find(s => s.id === showId);
  if (!show) return;

  const input = document.getElementById('search-input');
  const list = document.getElementById('autocomplete-list');

  input.value = show.name;
  input.dataset.selectedId = showId;
  list.classList.remove('active');
  updateGuessButton();
}

function updateGuessButton() {
  const input = document.getElementById('search-input');
  const btn = document.getElementById('guess-btn');
  const selectedId = input.dataset.selectedId;
  const hasValidSelection = selectedId && SHOWS_DATA.some(s => s.id === selectedId && s.name === input.value);

  btn.disabled = !hasValidSelection || gameState.gameOver;
}

// ============================================
// GAME LOGIC
// ============================================
function makeGuess() {
  const input = document.getElementById('search-input');
  const showId = input.dataset.selectedId;

  if (!showId || gameState.gameOver) return;

  const guessedShow = SHOWS_DATA.find(s => s.id === showId);
  if (!guessedShow) return;

  gameState.guesses.push(showId);

  // Check if correct
  if (showId === gameState.targetShow.id) {
    gameState.won = true;
    gameState.gameOver = true;
    showResult();
  } else {
    // Wrong guess - show feedback and reveal more
    showFeedback(guessedShow);
    gameState.revealLevel = Math.min(gameState.revealLevel + 1, 5);
    renderGrid();
    updateInfoBar();

    if (gameState.guesses.length >= gameState.maxGuesses) {
      gameState.gameOver = true;
      showResult();
    }
  }

  // Clear input
  input.value = '';
  input.dataset.selectedId = '';
  updateGuessButton();
  updateGuessesRemaining();
  saveGameState();
}

function showFeedback(guessedShow) {
  const container = document.getElementById('feedback-container');
  const target = gameState.targetShow;

  const seasonArrow = guessedShow.seasons.length < target.seasons.length ? 'up' :
                      guessedShow.seasons.length > target.seasons.length ? 'down' : 'match';
  const ratingArrow = guessedShow.avgRating < target.avgRating ? 'up' :
                      guessedShow.avgRating > target.avgRating ? 'down' : 'match';
  const yearArrow = guessedShow.year > target.year ? 'down' :
                    guessedShow.year < target.year ? 'up' : 'match';
  const genreMatch = guessedShow.genre === target.genre ? 'match' : '';

  const arrowSymbol = {
    up: '\u2191',
    down: '\u2193',
    match: '\u2713'
  };

  const row = document.createElement('div');
  row.className = 'feedback-row';
  row.innerHTML = `
    <span class="feedback-show-name">${guessedShow.name}</span>
    <div class="feedback-indicators">
      <span class="feedback-indicator">
        <span class="arrow ${seasonArrow}">${arrowSymbol[seasonArrow]}</span>
        <span>Seasons</span>
      </span>
      <span class="feedback-indicator">
        <span class="arrow ${ratingArrow}">${arrowSymbol[ratingArrow]}</span>
        <span>Rating</span>
      </span>
      <span class="feedback-indicator">
        <span class="arrow ${yearArrow}">${arrowSymbol[yearArrow]}</span>
        <span>Year</span>
      </span>
      <span class="feedback-indicator">
        <span class="arrow ${genreMatch || 'down'}">${genreMatch ? arrowSymbol.match : 'X'}</span>
        <span>Genre</span>
      </span>
    </div>
  `;

  container.appendChild(row);
}

function updateGuessesRemaining() {
  const remaining = gameState.maxGuesses - gameState.guesses.length;
  document.getElementById('guesses-left').textContent = remaining;
}

// ============================================
// RESULT MODAL
// ============================================
function showResult() {
  const modal = document.getElementById('result-modal');
  const content = document.getElementById('result-content');
  const show = gameState.targetShow;

  const resultEmoji = gameState.won ?
    Array(gameState.guesses.length).fill('\u2b1b').join('') + '\ud83c\udfac' :
    Array(gameState.maxGuesses).fill('\u2b1b').join('') + '\u274c';

  content.innerHTML = `
    <img class="result-poster" src="${show.posterUrl}" alt="${show.name}" onerror="this.style.display='none'">
    <div class="result-title">${show.name}</div>
    <div class="result-meta">${show.year}${show.endYear ? '-' + show.endYear : '-present'} | ${show.genre} | ${show.network}</div>
    <p class="result-synopsis">${show.synopsis}</p>
    <div class="result-stats">
      ${gameState.won ? `Got it in ${gameState.guesses.length}/${gameState.maxGuesses}!` : `The answer was ${show.name}`}
    </div>
    <button class="share-btn" onclick="shareResult()">Share Result</button>
    <div class="share-copied" id="share-copied" style="display: none;">Copied to clipboard!</div>
  `;

  modal.style.display = 'flex';
  updateStats();

  // Disable input
  document.getElementById('search-input').disabled = true;
}

function shareResult() {
  const dayNum = gameState.mode === 'daily' ? getDayNumber() : 'Practice';
  const guessCount = gameState.won ? gameState.guesses.length : 'X';

  const emojiGrid = gameState.guesses.map((_, i) => {
    if (i === gameState.guesses.length - 1 && gameState.won) {
      return '\ud83d\udfe9'; // Green square for correct
    }
    return '\u2b1b'; // Black square for wrong
  }).join('');

  const text = `SeriesGuess #${dayNum} ${guessCount}/${gameState.maxGuesses}\n\n${emojiGrid}\n\nPlay at: seriesguess.com`;

  navigator.clipboard.writeText(text).then(() => {
    document.getElementById('share-copied').style.display = 'block';
    setTimeout(() => {
      document.getElementById('share-copied').style.display = 'none';
    }, 2000);
  });
}

// ============================================
// STATISTICS
// ============================================
function getStats() {
  const stored = localStorage.getItem('seriesguess-stats');
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    maxStreak: 0,
    guessDistribution: [0, 0, 0, 0, 0, 0]
  };
}

function updateStats() {
  const stats = getStats();

  stats.gamesPlayed++;
  if (gameState.won) {
    stats.gamesWon++;
    stats.currentStreak++;
    stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak);
    stats.guessDistribution[gameState.guesses.length - 1]++;
  } else {
    stats.currentStreak = 0;
  }

  localStorage.setItem('seriesguess-stats', JSON.stringify(stats));
  renderStats();
}

function renderStats() {
  const stats = getStats();

  document.getElementById('games-played').textContent = stats.gamesPlayed;
  document.getElementById('win-rate').textContent =
    stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) + '%' : '0%';
  document.getElementById('current-streak').textContent = stats.currentStreak;
  document.getElementById('max-streak').textContent = stats.maxStreak;

  // Distribution
  const maxDist = Math.max(...stats.guessDistribution, 1);
  const distContainer = document.getElementById('distribution');
  distContainer.innerHTML = stats.guessDistribution.map((count, i) => `
    <div class="dist-row">
      <span class="dist-label">${i + 1}</span>
      <div class="dist-bar${gameState.won && gameState.guesses.length === i + 1 ? ' highlight' : ''}"
           style="width: ${Math.max(24, (count / maxDist) * 200)}px">
        ${count}
      </div>
    </div>
  `).join('');
}

// ============================================
// LOCAL STORAGE
// ============================================
function saveGameState() {
  if (gameState.mode !== 'daily') return;

  const state = {
    date: new Date().toDateString(),
    guesses: gameState.guesses,
    revealLevel: gameState.revealLevel,
    gameOver: gameState.gameOver,
    won: gameState.won
  };
  localStorage.setItem('seriesguess-daily', JSON.stringify(state));
}

function loadGameState() {
  if (gameState.mode !== 'daily') return false;

  const stored = localStorage.getItem('seriesguess-daily');
  if (!stored) return false;

  const state = JSON.parse(stored);
  if (state.date !== new Date().toDateString()) {
    localStorage.removeItem('seriesguess-daily');
    return false;
  }

  gameState.guesses = state.guesses;
  gameState.revealLevel = state.revealLevel;
  gameState.gameOver = state.gameOver;
  gameState.won = state.won;

  return true;
}

// ============================================
// MODE TOGGLE
// ============================================
function toggleMode() {
  gameState.mode = gameState.mode === 'daily' ? 'practice' : 'daily';
  const btn = document.getElementById('mode-toggle');
  btn.querySelector('.mode-label').textContent = gameState.mode === 'daily' ? 'Daily' : 'Practice';
  btn.classList.toggle('practice', gameState.mode === 'practice');

  initGame();
}

// ============================================
// MODALS
// ============================================
function setupModals() {
  // Help modal
  document.getElementById('help-btn').addEventListener('click', () => {
    document.getElementById('help-modal').style.display = 'flex';
  });
  document.getElementById('close-help').addEventListener('click', () => {
    document.getElementById('help-modal').style.display = 'none';
  });

  // Stats modal
  document.getElementById('stats-btn').addEventListener('click', () => {
    renderStats();
    document.getElementById('stats-modal').style.display = 'flex';
  });
  document.getElementById('close-stats').addEventListener('click', () => {
    document.getElementById('stats-modal').style.display = 'none';
  });

  // Result modal
  document.getElementById('close-modal').addEventListener('click', () => {
    document.getElementById('result-modal').style.display = 'none';
  });

  // Close on background click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  });
}

// ============================================
// INITIALIZATION
// ============================================
function initGame() {
  // Reset state
  gameState.guesses = [];
  gameState.revealLevel = 0;
  gameState.gameOver = false;
  gameState.won = false;

  // Clear UI
  document.getElementById('feedback-container').innerHTML = '';
  document.getElementById('search-input').value = '';
  document.getElementById('search-input').dataset.selectedId = '';
  document.getElementById('search-input').disabled = false;
  document.getElementById('genre-hint').style.display = 'none';
  document.getElementById('year-hint').style.display = 'none';
  document.getElementById('reviews-hint').style.display = 'none';

  // Select target show
  if (gameState.mode === 'daily') {
    const index = getDailyPuzzleIndex();
    gameState.targetShow = SHOWS_DATA[index];

    // Try to load saved state
    if (loadGameState()) {
      // Restore previous game
      renderGrid();
      updateInfoBar();

      // Rebuild feedback
      gameState.guesses.forEach(guessId => {
        const show = SHOWS_DATA.find(s => s.id === guessId);
        if (show && show.id !== gameState.targetShow.id) {
          showFeedback(show);
        }
      });

      if (gameState.gameOver) {
        showResult();
      }
    }
  } else {
    // Practice mode - random show
    const randomIndex = Math.floor(Math.random() * SHOWS_DATA.length);
    gameState.targetShow = SHOWS_DATA[randomIndex];
  }

  renderGrid();
  updateInfoBar();
  updateGuessesRemaining();
  updateGuessButton();
}

// Start
document.addEventListener('DOMContentLoaded', () => {
  setupAutocomplete();
  setupModals();

  document.getElementById('guess-btn').addEventListener('click', makeGuess);
  document.getElementById('mode-toggle').addEventListener('click', toggleMode);

  initGame();
});
