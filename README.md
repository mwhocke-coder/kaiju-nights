# Kaiju Nights

A no-install Godzilla watchlist for Liam and Dad.

## Step 1: Open the app

Double-click `index.html`. It opens in your normal web browser. You do not need a terminal, an account, or any extra software.

## Step 2: Try the nested collapsibles

1. Click an era such as **Showa**.
2. Click a title such as **Godzilla (1954)** inside it.
3. The title opens to show its poster, synopsis, IMDb link, and the Liam/Dad checkboxes.

That is the nested part: a collapsible title lives inside a collapsible era.

Each TV show has one more nested section called **Episode checklist**. Episode titles load the first time you open a show and are then cached in the browser. Every episode has its own Liam and Dad checkboxes.

## Step 3: Check off a movie

Click Liam, Dad, or both. The app saves that choice in the browser automatically. The progress panel at the top updates too.

The saved progress belongs to that browser on that computer. Clearing the browser's site data will reset it.

For TV shows, checking Liam or Dad at the series level checks every episode for that person. Unchecking an individual episode changes the whole-series check back to incomplete.

## Filter the collection

Use the filter bar above the eras to show everything, unfinished titles, titles Liam or Dad still needs, or titles watched together. Combine that with the format menu to show only movies or only TV. **Clear filters** returns to the complete collection.

Choose **Pick tonight’s title** to select one random title from the current filtered results. **Open pick** expands its era and details; **Pick again** rerolls without immediately repeating the same title.

## Back up your progress

Choose **Save backup** to save a small dated `.json` file. If an embedded browser blocks file saving, choose **Copy backup**, paste the copied text into Notepad, and save it with a `.json` extension. To move or recover the checklist, choose **Import progress** and select the backup. Import replaces the progress currently stored in that browser.

## What each code file does

- `index.html` is the skeleton: headings, progress panel, and reusable templates.
- `styles.css` controls colors, spacing, responsive layout, and the monster-movie look.
- `app.js` contains the catalog and all behavior: building the eras, opening entries, loading poster metadata, saving checkmarks, and calculating progress.
- `assets/` contains the five transparent, era-specific Godzilla silhouette images.

## Easiest first customization

Open `styles.css` in a text editor. Near the top, change the color after `--acid:` and refresh the browser. For example:

```css
--acid: #ffd84d;
```

Congratulations: you just changed the app's design system.
