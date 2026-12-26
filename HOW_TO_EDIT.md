# How to edit this site

All the words are in `content.js`. Change only the text between quote marks.

- **Fix or change text:** open `content.js`, edit, save.
- **Swap a picture:** put the new file in `images`, then change the file name in `content.js`. Keep pictures under about 1 MB.
- **Add GitHub or another link:** add a line to `links` near the top of `content.js`. LinkedIn is already there, and an example is above it. Each link shows at the right end of the top menu.
- **Add a resume button:** put the PDF next to `index.html` and write its name in `resumeFile`.
- **Move a project up or down:** cut its whole block, from `{` to `},`, and paste it where you want it inside `projects` in `content.js`. A project with `group: "builds"` shows in "Built for fun". Remove that line to move it up with the main projects.
- **Preview:** double-click `index.html`.

If the page goes blank after an edit, a quote mark or comma is probably missing near your last change.

## Put it online with GitHub Pages

1. On GitHub, click +, then "New repository". Name it `alexander-gonzaleztran.github.io`, all lowercase. Choose Public, turn on "Add README", and click "Create repository".
2. Click "Add file", then "Upload files". Open this folder, select everything inside it (not the folder itself), and drag it in. Commit to the `main` branch.
3. Open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", then the `main` branch and the `/ (root)` folder. Save if there is a Save button.
4. Within about 10 minutes the site is at `https://alexander-gonzaleztran.github.io`.

Later edits: open `content.js` on GitHub, click the pencil, change the text and commit to `main`. The site updates within about 10 minutes.
