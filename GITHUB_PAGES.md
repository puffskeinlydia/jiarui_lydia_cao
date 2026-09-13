# GitHub Pages Publishing

This repository includes a static GitHub Pages version of the website in
`docs/`.

## Publish From GitHub

1. Create a GitHub repository for the site.
2. Push this repository to GitHub.
3. In the GitHub repository, open **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Set the branch to `master` or `main`, depending on what GitHub shows.
6. Set the folder to `/docs`.
7. Save.

GitHub will publish the site at either:

- `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`, or
- `https://YOUR-USERNAME.github.io/` if the repository is named
  `YOUR-USERNAME.github.io`.

## Edit Later

For the GitHub Pages version, edit `docs/index.html` directly. It is a plain
HTML file with the same content as the current site.

For the local React/ChatGPT Sites version, edit `app/page.tsx`.

If you want the React source and GitHub Pages version to stay perfectly synced,
update both files when making content changes.
