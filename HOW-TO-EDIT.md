# How to update your website

Everything you'll ever want to change is in **one file: `content.js`**.
Open it on GitHub, click the ✏️ pencil icon, edit the text, then click **Commit changes**. The site updates in about a minute.

| I want to… | Do this in `content.js` |
|---|---|
| Change my location (I moved) | Edit `location: { place: "...", note: "..." }` |
| Finish the program / pass PL-300 | Edit the `education` / `certifications` items: change `when` and delete `inProgress: true` |
| Update "Currently" on the top card | Edit `hero.currently` |
| Add a new job | Copy a `{ type: "job", ... }` block in `experience`, paste it at the top, edit it |
| Add a project | Copy a block in `projects`, edit it. Put a screenshot in `images/projects/` and set `thumb: "images/projects/your-file.png"` |
| Link a project to its GitHub | Set `link: "https://github.com/..."` (leave `""` to hide the button) |
| Change an offline photo | Upload the photo to `images/offline/`, then edit the `img`, `place` and `caption` |
| Change email or LinkedIn | Edit `email` / `linkedin` at the top |
| Add school logos | Upload them to `images/logos/` named `niagara-college.png`, `herzing-college.png`, `gtu.png`. No code changes needed |
| Add Fintech dashboard screenshots | Upload `fintech-overview.png`, `fintech-rules.png`, `fintech-velocity.png` and `Fintech-Risk-Dashboard.pdf` to `images/projects/`. They appear on the card and the case-study page automatically |
| Show the Fintech GitHub button | In `fintechPage`, paste your repo link into `github: ""` |
| Show the live Power BI dashboard | In `fintechPage`, paste your Publish-to-web link into `embed: ""` |
| Change my portrait in About | Upload the image to `images/`, then edit `aboutPhoto.img` (a photo with the background removed looks best) |

**Rules for editing:** keep the quotes `"like this"`, keep the commas at the end of lines, and don't delete curly brackets `{ }`. If the page goes blank after an edit, a comma or quote is missing; undo the last change on GitHub (History → revert).

## Updating your résumé
Upload your new PDF to the repo with **exactly this name: `ShreyasPatel_Resume.pdf`**. When GitHub asks, replace the old file. Every résumé button on the site automatically uses the new file. (If you see the old one, hard-refresh with Ctrl+Shift+R.)

## Files
- `index.html`: page skeleton (rarely needs edits)
- `content.js`: **all your text** ← edit this
- `styles.css`: colours and layout (theme colours are at the very top)
- `script.js`: builds the page and runs the animations
- `fintech.html`, `chicago.html` + `case.js`: the two case-study pages (their text is in `content.js` → `fintechPage` and `chicagoPage`)
- To add another case study: copy `chicago.html`, change `data-page="chicagoPage"` to a new name, and add a matching block in `content.js`
- `images/`: portrait, offline photos, link-preview image
- `ShreyasPatel_Resume.pdf`: your résumé
