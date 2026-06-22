const eras = [
  {
    name: "Showa", years: "1954–1975", description: "The original run: earnest nuclear horror, colorful alien invasions, and the era where Godzilla slowly changed from menace to mighty defender.",
    titles: [
      ["Godzilla",1954,"Film","tt0047034","Japan","A prehistoric sea monster, awakened and empowered by nuclear testing, brings devastation to postwar Tokyo."],
      ["Godzilla Raids Again",1955,"Film","tt0048127","Japan","Godzilla returns and clashes with the spiked kaiju Anguirus as Osaka becomes their battleground."],
      ["King Kong vs. Godzilla",1962,"Film","tt0056142","Japan","A publicity scheme brings King Kong to Japan, setting up a colossal showdown with Godzilla."],
      ["Mothra vs. Godzilla",1964,"Film","tt0058379","Japan","When Mothra's egg washes ashore, greed and destruction draw her into battle against Godzilla."],
      ["Ghidorah, the Three-Headed Monster",1964,"Film","tt0058544","Japan","Godzilla, Rodan, and Mothra must unite against the planet-killing space dragon King Ghidorah."],
      ["Invasion of Astro-Monster",1965,"Film","tt0059346","Japan","Aliens borrow Earth's monsters to fight Ghidorah—but their generous offer hides a plan of conquest."],
      ["Ebirah, Horror of the Deep",1966,"Film","tt0060464","Japan","Shipwrecked heroes discover a secret island base guarded by a giant lobster and a sleeping Godzilla."],
      ["Son of Godzilla",1967,"Film","tt0061856","Japan","A weather experiment goes awry on Monster Island as Godzilla reluctantly protects the young Minilla."],
      ["Destroy All Monsters",1968,"Film","tt0063172","Japan","Alien invaders seize control of Earth's kaiju, forcing humanity into one enormous monster war."],
      ["All Monsters Attack",1969,"Film","tt0064373","Japan","A lonely boy escapes into dreams of Monster Island, where Minilla helps him find courage."],
      ["Godzilla vs. Hedorah",1971,"Film","tt0067148","Japan","Godzilla faces a toxic alien creature that grows stronger by feeding on Earth's pollution."],
      ["Godzilla vs. Gigan",1972,"Film","tt0068371","Japan","A manga artist uncovers an alien plot involving a theme park, Ghidorah, and the cyborg kaiju Gigan."],
      ["Godzilla vs. Megalon",1973,"Film","tt0070122","Japan","The undersea kingdom of Seatopia unleashes Megalon, prompting Jet Jaguar and Godzilla to answer the threat."],
      ["Godzilla vs. Mechagodzilla",1974,"Film","tt0071565","Japan","A mechanical Godzilla emerges from a mountain, revealing an alien invasion and awakening King Caesar."],
      ["Terror of Mechagodzilla",1975,"Film","tt0073373","Japan","Mechagodzilla returns alongside Titanosaurus in a dark revenge plot led by a disgraced scientist."]
    ]
  },
  {
    name: "Heisei", years: "1984–1998", description: "A tightly connected saga with bigger stakes, tragic monsters, and one gloriously overpowered radioactive dinosaur.",
    titles: [
      ["The Return of Godzilla",1984,"Film","tt0087344","Japan","Decades after the original attack, Godzilla reappears and turns Tokyo into the center of a Cold War crisis."],
      ["Godzilla vs. Biollante",1989,"Film","tt0097444","Japan","Genetic experiments fuse Godzilla's cells with a rose, creating the strange and powerful Biollante."],
      ["Godzilla vs. King Ghidorah",1991,"Film","tt0104352","Japan","Time travelers offer to erase Godzilla from history, but their mission creates an even greater threat."],
      ["Godzilla vs. Mothra",1992,"Film","tt0107027","Japan","An ancient conflict involving Mothra and Battra awakens as Godzilla rises from the sea."],
      ["Godzilla vs. Mechagodzilla II",1993,"Film","tt0107028","Japan","Humanity builds its ultimate anti-Godzilla weapon while Rodan protects a mysterious giant egg."],
      ["Godzilla vs. SpaceGodzilla",1994,"Film","tt0111282","Japan","A cosmic duplicate of Godzilla arrives on Earth, imprisoning Little Godzilla and crystalizing a city."],
      ["Godzilla vs. Destoroyah",1995,"Film","tt0113187","Japan","As Godzilla's heart approaches a catastrophic meltdown, a monster born from the Oxygen Destroyer attacks."],
      ["Godzilla Island",1997,"TV series","tt0233086","Japan","A live-action miniature series follows the monsters of Godzilla Island as they defend their home from alien threats.",76142]
    ]
  },
  {
    name: "Millennium", years: "1999–2004", description: "Six bold stand-alone reinventions, from a mysterious alien spacecraft to one final globe-trotting monster brawl.",
    titles: [
      ["Godzilla 2000: Millennium",1999,"Film","tt0188640","Japan","A UFO seeks Godzilla's regenerative power and transforms into the monstrous Orga."],
      ["Godzilla vs. Megaguirus",2000,"Film","tt0255198","Japan","A dangerous weapon creates a dimensional rift, unleashing a swarm whose queen challenges Godzilla."],
      ["Godzilla, Mothra and King Ghidorah: Giant Monsters All-Out Attack",2001,"Film","tt0279112","Japan","A supernaturally possessed Godzilla attacks Japan as three ancient guardian monsters awaken."],
      ["Godzilla Against Mechagodzilla",2002,"Film","tt0314111","Japan","Japan builds Kiryu, a cyborg weapon made from the original Godzilla's bones, to stop a new Godzilla."],
      ["Godzilla: Tokyo S.O.S.",2003,"Film","tt0366526","Japan","Mothra demands the return of Godzilla's bones while Kiryu prepares for another desperate defense of Tokyo."],
      ["Godzilla: Final Wars",2004,"Film","tt0399102","Japan","Godzilla battles a planet's worth of kaiju after aliens unleash monsters across the globe."]
    ]
  },
  {
    name: "Reiwa", years: "2016–present", description: "Modern Japanese Godzilla: political satire, anime-scale science fiction, an acclaimed postwar epic, and wonderfully odd television experiments.",
    titles: [
      ["Shin Godzilla",2016,"Film","tt4262980","Japan","A rapidly evolving creature attacks Tokyo while government officials struggle to respond to an unprecedented crisis."],
      ["Godzilla: Planet of the Monsters",2017,"Animated film","tt5979872","Japan","Human refugees return to Earth after 20,000 years and find that Godzilla now rules the planet."],
      ["Godzilla: City on the Edge of Battle",2018,"Animated film","tt8015080","Japan","The survivors discover a nanometal fortress and prepare a technological counterattack against Godzilla Earth."],
      ["Godzilla: The Planet Eater",2018,"Animated film","tt8478602","Japan","With Earth civilization collapsing, Ghidorah descends as an impossible being from another dimension."],
      ["Godzilla Singular Point",2021,"Animated TV series","tt13229934","Japan","Two young geniuses investigate strange signals and impossible creatures as a catastrophe approaches.",51029],
      ["Chibi Godzilla Raids Again",2023,"Animated short series","tt26779538","Japan","Adorable versions of Godzilla and friends navigate tiny rivalries and everyday life on Monster Island.",69650],
      ["Godzilla Minus One",2023,"Film","tt23289160","Japan","A guilt-haunted veteran joins a civilian effort to stop Godzilla in a Japan already devastated by war."]
    ]
  },
  {
    name: "American", years: "1978–present", description: "American adaptations and the Monsterverse: skyscraper-sized spectacle spanning movies, animation, and streaming adventures.",
    titles: [
      ["Godzilla",1978,"Animated TV series","tt0182628","United States","Godzilla and his young companion Godzooky protect a research crew from monsters and disasters around the world.",9709],
      ["Godzilla",1998,"Film","tt0120685","United States","A gigantic mutated creature reaches Manhattan, where the military and a scientist race to contain it."],
      ["Godzilla: The Series",1998,"Animated TV series","tt0177443","United States","A surviving hatchling bonds with scientist Nick Tatopoulos and battles mutations around the world.",9708],
      ["Godzilla",2014,"Film","tt0831387","United States","Godzilla rises to restore nature's balance when ancient parasitic creatures threaten humanity."],
      ["Kong: Skull Island",2017,"Monsterverse film","tt3731562","United States","An expedition to an uncharted island enters the domain of Kong and the creatures beneath it."],
      ["Godzilla: King of the Monsters",2019,"Film","tt3741700","United States","Godzilla collides with Mothra, Rodan, and King Ghidorah as the Titans awaken worldwide."],
      ["Godzilla vs. Kong",2021,"Film","tt5034838","United States","Godzilla and Kong are drawn into a spectacular clash while a hidden force threatens both Titans."],
      ["Skull Island",2023,"Animated TV series","tt13929756","United States","Shipwrecked explorers encounter Kong and other enormous creatures on a mysterious island.",53162],
      ["Monarch: Legacy of Monsters",2023,"TV series","tt17220216","United States","Two siblings uncover their family's connection to Monarch while following the trail of Godzilla and the Titans.",60090],
      ["Godzilla x Kong: The New Empire",2024,"Film","tt14539740","United States","Godzilla and Kong confront a hidden threat from the Hollow Earth that challenges both of their worlds."]
    ]
  }
];

const STORAGE_KEY = "kaiju-nights-watchlist-v1";
const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
const eraList = document.querySelector("#era-list");
const eraTemplate = document.querySelector("#era-template");
const titleTemplate = document.querySelector("#title-template");

const slug = (title, year) => `${title}-${year}`.toLowerCase().replace(/[^a-z0-9]+/g,"-");

eras.forEach((era, eraIndex) => {
  const eraNode = eraTemplate.content.cloneNode(true);
  const details = eraNode.querySelector(".era");
  details.dataset.era = era.name.toLowerCase();
  eraNode.querySelector(".era__number").textContent = String(eraIndex + 1).padStart(2,"0");
  eraNode.querySelector(".era__title").textContent = era.name;
  eraNode.querySelector(".era__years").textContent = era.years;
  const eraSilhouette = eraNode.querySelector(".era__silhouette");
  eraSilhouette.src = `assets/godzilla-${era.name.toLowerCase()}.png`;
  eraSilhouette.alt = `${era.name}-era Godzilla silhouette`;
  eraNode.querySelector(".era__count").textContent = `${era.titles.length} titles`;
  eraNode.querySelector(".era__description").textContent = era.description;
  const list = eraNode.querySelector(".title-list");

  era.titles.forEach(([title,year,kind,imdb,country,fallback,tvmaze]) => {
    const itemNode = titleTemplate.content.cloneNode(true);
    const card = itemNode.querySelector(".title-card");
    const id = slug(title,year);
    card.dataset.id = id;
    card.dataset.format = /series/i.test(kind) ? "tv" : "movie";
    itemNode.querySelector(".title-card__year").textContent = year;
    itemNode.querySelector(".title-card__name").textContent = title;
    itemNode.querySelector(".title-card__kind").textContent = kind;
    itemNode.querySelector(".title-card__description").textContent = fallback;
    itemNode.querySelector(".title-card__meta").innerHTML = `<span>${country}</span><span>${kind}</span><span>${year}</span>`;
    itemNode.querySelector(".imdb-link").href = `https://www.imdb.com/title/${imdb}/`;
    const poster = itemNode.querySelector(".poster");
    poster.alt = `${title} poster`;
    poster.addEventListener("error", () => poster.hidden = true);
    itemNode.querySelectorAll('input[data-level="title"]').forEach(input => {
      const key = `${id}:${input.dataset.viewer}`;
      input.checked = Boolean(saved[key]);
      input.addEventListener("change", () => {
        saved[key] = input.checked;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        syncEpisodesFromSeries(card, input.dataset.viewer, input.checked);
        updateProgress();
        updateMiniChecks(card);
      });
    });
    updateMiniChecks(card);
    card.addEventListener("toggle", () => {
      if (card.open && !card.dataset.loaded) loadMetadata(card, imdb, fallback, title, kind);
      if (card.open && tvmaze && !card.dataset.episodesLoaded) loadEpisodes(card, tvmaze, id);
    });
    if (tvmaze) itemNode.querySelector(".episodes").hidden = false;
    list.appendChild(itemNode);
  });
  eraList.appendChild(eraNode);
});

async function loadMetadata(card, imdb, fallback, title, kind) {
  card.dataset.loaded = "true";
  const poster = card.querySelector(".poster");
  try {
    const mediaType = /series/i.test(kind) ? "series" : "movie";
    const response = await fetch(`https://v3-cinemeta.strem.io/meta/${mediaType}/${imdb}.json`);
    if (!response.ok) throw new Error("Metadata unavailable");
    const { meta } = await response.json();
    if (meta.poster) poster.src = meta.poster;
    if (meta.description) card.querySelector(".title-card__description").textContent = meta.description;
  } catch {
    card.querySelector(".title-card__description").textContent = fallback;
    poster.alt = `Poster unavailable for ${title}`;
  }
}

async function loadEpisodes(card, tvmazeId, seriesId) {
  card.dataset.episodesLoaded = "true";
  const list = card.querySelector(".episode-list");
  const count = card.querySelector(".episode-count");
  list.innerHTML = '<p class="episode-message">Calling Monarch for the episode files…</p>';
  const cacheKey = `kaiju-episodes-${tvmazeId}`;
  let episodes;

  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      episodes = JSON.parse(cached);
    } else {
      const response = await fetch(`https://api.tvmaze.com/shows/${tvmazeId}/episodes`);
      if (!response.ok) throw new Error("Episode data unavailable");
      const data = await response.json();
      episodes = data.map(episode => ({
        id: episode.id,
        season: episode.season,
        number: episode.number,
        name: episode.name
      }));
      localStorage.setItem(cacheKey, JSON.stringify(episodes));
    }
  } catch {
    count.textContent = "Internet needed";
    list.innerHTML = '<p class="episode-message">Episode titles could not load. Check your internet connection, close this show, and open it again to retry.</p>';
    delete card.dataset.episodesLoaded;
    return;
  }

  count.textContent = `${episodes.length} episodes`;
  list.innerHTML = "";
  const fragment = document.createDocumentFragment();

  episodes.forEach((episode, index) => {
    const row = document.createElement("div");
    row.className = "episode-row";
    const number = episode.number ?? index + 1;
    const season = episode.season ?? 1;
    row.innerHTML = `
      <span class="episode-code">S${String(season).padStart(2,"0")} E${String(number).padStart(2,"0")}</span>
      <span class="episode-title"></span>
      <label class="episode-check episode-check--liam">
        <input type="checkbox" data-level="episode" data-viewer="liam" />
        <span class="custom-check"></span><span>Liam</span>
      </label>
      <label class="episode-check episode-check--dad">
        <input type="checkbox" data-level="episode" data-viewer="dad" />
        <span class="custom-check"></span><span>Dad</span>
      </label>`;
    row.querySelector(".episode-title").textContent = episode.name || `Episode ${number}`;
    row.querySelectorAll('input[data-level="episode"]').forEach(input => {
      const key = `episode:${seriesId}:${episode.id}:${input.dataset.viewer}`;
      input.dataset.storageKey = key;
      input.checked = Boolean(saved[key]);
      input.addEventListener("change", () => {
        saved[key] = input.checked;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        syncSeriesFromEpisodes(card, input.dataset.viewer);
      });
    });
    fragment.appendChild(row);
  });

  list.appendChild(fragment);
  ["liam","dad"].forEach(viewer => {
    const master = card.querySelector(`[data-level="title"][data-viewer="${viewer}"]`);
    if (master.checked) syncEpisodesFromSeries(card, viewer, true);
  });
}

function syncEpisodesFromSeries(card, viewer, checked) {
  const episodeInputs = [...card.querySelectorAll(`[data-level="episode"][data-viewer="${viewer}"]`)];
  if (!episodeInputs.length) return;
  episodeInputs.forEach(input => {
    input.checked = checked;
    saved[input.dataset.storageKey] = checked;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  updateProgress();
  updateMiniChecks(card);
}

function syncSeriesFromEpisodes(card, viewer) {
  const episodeInputs = [...card.querySelectorAll(`[data-level="episode"][data-viewer="${viewer}"]`)];
  if (!episodeInputs.length) return;
  const master = card.querySelector(`[data-level="title"][data-viewer="${viewer}"]`);
  master.checked = episodeInputs.every(input => input.checked);
  saved[`${card.dataset.id}:${viewer}`] = master.checked;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  updateProgress();
  updateMiniChecks(card);
}

function updateMiniChecks(card) {
  const states = [...card.querySelectorAll('input[data-level="title"]')].map(input => input.checked);
  card.querySelector(".mini-checks").innerHTML = states.map(done => `<i class="${done ? "done" : ""}"></i>`).join("");
}

function updateProgress() {
  const cards = [...document.querySelectorAll(".title-card")];
  const count = viewer => cards.filter(card => card.querySelector(`[data-level="title"][data-viewer="${viewer}"]`).checked).length;
  const liam = count("liam");
  const dad = count("dad");
  const together = cards.filter(card => [...card.querySelectorAll('input[data-level="title"]')].every(input => input.checked)).length;
  document.querySelector("#liam-count").textContent = liam;
  document.querySelector("#dad-count").textContent = dad;
  document.querySelector("#together-count").textContent = together;
  document.querySelector("#liam-total").textContent = `of ${cards.length} watched`;
  document.querySelector("#dad-total").textContent = `of ${cards.length} watched`;
  document.querySelector("#progress-bar").style.width = `${((liam + dad) / (cards.length * 2)) * 100}%`;
  applyFilters();
}

const activeFilters = { status: "all", format: "all" };
let selectedCard = null;

function applyFilters() {
  let visibleTotal = 0;
  document.querySelectorAll(".era").forEach(era => {
    let visibleInEra = 0;
    const cards = [...era.querySelectorAll(".title-card")];
    cards.forEach(card => {
      const liam = card.querySelector('[data-level="title"][data-viewer="liam"]').checked;
      const dad = card.querySelector('[data-level="title"][data-viewer="dad"]').checked;
      const statusMatches = {
        all: true,
        unwatched: !liam || !dad,
        liam: !liam,
        dad: !dad,
        together: liam && dad
      }[activeFilters.status];
      const formatMatches = activeFilters.format === "all" || card.dataset.format === activeFilters.format;
      card.hidden = !(statusMatches && formatMatches);
      if (!card.hidden) visibleInEra += 1;
    });
    era.hidden = visibleInEra === 0;
    era.querySelector(".era__count").textContent = visibleInEra === cards.length
      ? `${cards.length} titles`
      : `${visibleInEra} of ${cards.length}`;
    visibleTotal += visibleInEra;
  });
  document.querySelector("#empty-state").hidden = visibleTotal > 0;
  document.querySelector("#clear-filters").hidden = activeFilters.status === "all" && activeFilters.format === "all";
  if (selectedCard?.hidden) clearPicker();
}

document.querySelector("#status-filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-status]");
  if (!button) return;
  activeFilters.status = button.dataset.status;
  document.querySelectorAll("#status-filters button").forEach(item => {
    item.setAttribute("aria-pressed", String(item === button));
  });
  applyFilters();
});

document.querySelector("#format-filter").addEventListener("change", event => {
  activeFilters.format = event.target.value;
  applyFilters();
});

document.querySelector("#clear-filters").addEventListener("click", () => {
  activeFilters.status = "all";
  activeFilters.format = "all";
  document.querySelectorAll("#status-filters button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.status === "all"));
  });
  document.querySelector("#format-filter").value = "all";
  applyFilters();
});

document.querySelector("#pick-title").addEventListener("click", pickTonight);
document.querySelector("#pick-again").addEventListener("click", pickTonight);
document.querySelector("#open-pick").addEventListener("click", () => {
  if (!selectedCard) return;
  const era = selectedCard.closest(".era");
  era.open = true;
  selectedCard.open = true;
  selectedCard.scrollIntoView({behavior:"smooth", block:"center"});
});

function pickTonight() {
  const choices = [...document.querySelectorAll(".title-card:not([hidden])")];
  if (!choices.length) return;
  let next = choices[Math.floor(Math.random() * choices.length)];
  if (choices.length > 1 && next === selectedCard) {
    next = choices[(choices.indexOf(next) + 1) % choices.length];
  }
  document.querySelectorAll(".title-card.picker-picked").forEach(card => card.classList.remove("picker-picked"));
  selectedCard = next;
  selectedCard.classList.add("picker-picked");
  const era = selectedCard.closest(".era");
  document.querySelector("#picker-title").textContent = selectedCard.querySelector(".title-card__name").textContent;
  document.querySelector("#picker-meta").textContent = `${era.querySelector(".era__title").textContent} era · ${selectedCard.querySelector(".title-card__year").textContent} · ${selectedCard.querySelector(".title-card__kind").textContent}`;
  const result = document.querySelector("#picker-result");
  result.hidden = false;
  result.scrollIntoView({behavior:"smooth", block:"nearest"});
}

function clearPicker() {
  selectedCard?.classList.remove("picker-picked");
  selectedCard = null;
  document.querySelector("#picker-result").hidden = true;
}

function createBackupText() {
  return JSON.stringify({
    app: "Kaiju Nights",
    version: 1,
    exportedAt: new Date().toISOString(),
    progress: saved
  }, null, 2);
}

document.querySelector("#export-progress").addEventListener("click", async () => {
  const backupText = createBackupText();
  const filename = `kaiju-nights-backup-${new Date().toISOString().slice(0,10)}.json`;
  try {
    if ("showSaveFilePicker" in window) {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{description:"Kaiju Nights backup", accept:{"application/json":[".json"]}}]
      });
      const writable = await handle.createWritable();
      await writable.write(backupText);
      await writable.close();
      setBackupStatus(`Backup saved as ${filename}.`, "success");
      return;
    }
    downloadBackup(backupText, filename);
  } catch (error) {
    if (error?.name === "AbortError") {
      setBackupStatus("Save canceled—your progress is unchanged.", "error");
    } else {
      setBackupStatus("This browser blocked saving. Use Copy backup instead.", "error");
    }
  }
});

function downloadBackup(backupText, filename) {
  const blob = new Blob([backupText], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  setBackupStatus(`Backup sent to Downloads as ${filename}.`, "success");
}

document.querySelector("#copy-progress").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(createBackupText());
    setBackupStatus("Backup copied. Paste it into Notepad and save it as a .json file.", "success");
  } catch {
    setBackupStatus("Clipboard access was blocked. Try Save backup in your regular browser.", "error");
  }
});

document.querySelector("#import-progress").addEventListener("change", async event => {
  const input = event.target;
  const file = input.files?.[0];
  if (!file) return;
  try {
    const backup = JSON.parse(await file.text());
    if (backup.app !== "Kaiju Nights" || backup.version !== 1 || !backup.progress || typeof backup.progress !== "object") {
      throw new Error("Not a Kaiju Nights backup");
    }
    const imported = Object.entries(backup.progress).filter(([key,value]) =>
      /^[a-z0-9:-]+$/.test(key) && typeof value === "boolean"
    );
    if (!imported.length && Object.keys(backup.progress).length) throw new Error("Backup contains invalid progress data");
    Object.keys(saved).forEach(key => delete saved[key]);
    imported.forEach(([key,value]) => saved[key] = value);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    restoreProgressToPage();
    setBackupStatus(`Progress restored from ${file.name}.`, "success");
  } catch {
    setBackupStatus("That file could not be imported. Choose a Kaiju Nights backup.", "error");
  } finally {
    input.value = "";
  }
});

function restoreProgressToPage() {
  document.querySelectorAll(".title-card").forEach(card => {
    card.querySelectorAll('input[data-level="title"]').forEach(input => {
      input.checked = Boolean(saved[`${card.dataset.id}:${input.dataset.viewer}`]);
    });
    card.querySelectorAll('input[data-level="episode"]').forEach(input => {
      input.checked = Boolean(saved[input.dataset.storageKey]);
    });
    updateMiniChecks(card);
  });
  updateProgress();
}

function setBackupStatus(message, state) {
  const status = document.querySelector("#backup-status");
  status.textContent = message;
  status.dataset.state = state;
}

document.querySelector("#continue-button").addEventListener("click", () => {
  const firstEra = document.querySelector(".era");
  firstEra.open = true;
  firstEra.scrollIntoView({behavior:"smooth", block:"start"});
});

const expandButton = document.querySelector("#expand-all");
expandButton.addEventListener("click", () => {
  const eraDetails = [...document.querySelectorAll(".era")];
  const shouldOpen = eraDetails.some(era => !era.open);
  eraDetails.forEach(era => era.open = shouldOpen);
  expandButton.textContent = shouldOpen ? "Collapse all eras" : "Expand all eras";
});

updateProgress();
