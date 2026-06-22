# Publish Kaiju Nights with GitHub Pages

## 1. Create the repository

Open <https://github.com/new> while signed in.

- Repository name: `kaiju-nights`
- Description: `Liam and Dad's Godzilla watchlist`
- Visibility: **Public**
- Leave the README, `.gitignore`, and license initialization boxes unchecked.

Choose **Create repository**.

## 2. Upload the site

On the empty repository page, choose **uploading an existing file**.

Open the `outputs` folder in Windows File Explorer. Drag all of its contents—not the `outputs` folder itself—onto GitHub's upload area. This includes:

- `index.html`
- `styles.css`
- `app.js`
- the `assets` folder
- `README.md`
- `PUBLISH.md`

Enter `Publish Kaiju Nights` as the commit message and choose **Commit changes**.

Do not upload any backup `.json` files. Those contain watch history.

## 3. Turn on GitHub Pages

In the repository, open **Settings → Pages**.

Under **Build and deployment**:

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/(root)**

Choose **Save**. GitHub will display the public HTTPS address after deployment finishes.

## Future updates

Upload changed files through **Add file → Upload files** in the repository. Files with the same names are replaced when the new commit is saved. Browser watch history is not part of the published files.
