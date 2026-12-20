# MD AFAN · Full-Stack Developer

A static HTML, CSS and vanilla JavaScript portfolio with a backend engineering focus. The contact form uses the existing Formspree endpoint. No package installation, build step or server-side code is required.

## Change the design

Use the **Design** button in the header. The sun or moon beside it changes the colour mode. The browser remembers the last design and saves one colour choice per layout. If browser storage is disabled, you can still change the design during the visit.

| Design | First visit | Layout |
| --- | --- | --- |
| Studio | Light | Serif type, an arched portrait, a technology strip and wide project rows |
| Terminal | Dark | An editor-style photo and code panel, monospaced text and mint accents |
| Bento | Light | Rounded pastel panels, individual social tiles and coloured skill groups |
| Orbit | Dark | The previous blue and violet layout with a circular portrait |

Press Enter or Space on **Design** to show the choices. Use the arrow keys or Tab to move, Enter to select and Escape to close. All designs share the same profile, project data, contact form and downloadable résumé.

To change the default for new visitors, edit `defaultDesign` at the top of `index.html`. Valid names are `studio`, `terminal`, `bento` and `orbit`. To change an initial colour scheme, edit its entry in `designModes`. Existing choices take precedence in the same browser.

## Open the site

Extract the ZIP and open `mdafan-portfolio/index.html` in a current browser. For a local HTTP preview, open a terminal inside that folder and run the command below if Python 3 is installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). Stop it with Ctrl+C. The layout, fonts, images and résumé are local. External links and message delivery require internet access. The clipboard button selects the address for manual copying if the browser denies clipboard access.

The separate single-file preview is a snapshot for quick review. Edit the source folder to make changes. Only deploy the contents of `mdafan-portfolio/`. The ZIP also preserves unused original photographs and icons in `unused-originals/` and browser captures in `screenshots/`. Keep these two folders out of a public deployment.

## Edit the portfolio

| File | Purpose |
| --- | --- |
| `index.html` | Navigation, introduction, about, skills, experience, education, contact fields, metadata and Person structured data |
| `style.css` | Theme variables, typography and component styles |
| `mediaqueries.css` | Responsive layouts, reduced motion and forced colours |
| `designs.css` | Design menu, local typefaces, layout variants and responsive overrides |
| `script.js` | Project content, navigation, theme, dialogs and form submission |
| `assets/a.jpg`, `assets/r.jpg` | Original profile photographs |
| `assets/project-*.png` | Original screenshots displayed in project dialogs |
| `assets/thumb-*.webp` | Smaller images for project cards |
| `assets/MD-Afan-Resume.pdf` | Public one-page résumé with the portfolio email |
| `assets/icons.js`, `assets/mark.svg` | Inline SVG symbols, brand mark and favicon |

To add a project, duplicate an object in the `projects` array at the top of `script.js`. Give it its own name, category, description, technology list, image paths and links. Use trusted local text only. Keep `demo: null` until a real demo exists. Category filters appear automatically once there are more than three entries. The LearnCode card currently links to the repository only.

Replace the PDF at the same path to update the résumé. If you remove the PDF, also remove the résumé link and adjacent separator in the hero. Replace any phone or alternate email in a future résumé if you want to keep it private.

To change the colours, edit the matching theme variables in `designs.css`. Orbit uses the shared variables in `style.css`.

## Publish when ready

No site was published during development. Review the contact details, résumé, project screenshots and availability before making the folder public.

### GitHub Pages

1. Create or select a repository. Put the contents of `mdafan-portfolio/` in the root of the intended branch. Keep `index.html` alongside `style.css`, `script.js`, `mediaqueries.css` and `assets/`.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose the branch that holds the files, select **/(root)** and save. Open the resulting Pages address once the deployment finishes.
4. Verify the project dialogs, résumé download and menu from the published URL. Paths are relative so a repository subdirectory works.

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### Netlify

1. Sign in and open [Netlify Drop](https://app.netlify.com/drop).
2. Drag the extracted `mdafan-portfolio` folder into the drop area when ready to publish. Its top level must contain `index.html`.
3. For a Git-connected setup, set the publish directory to the folder containing `index.html` and leave the build command empty. For manual updates, use the existing site's **Deploys** page.

[Netlify deployment guide](https://docs.netlify.com/deploy/create-deploys/)

### Social previews and contact

Once the final domain is known, add a canonical link and an `og:url` tag with the public page URL. Set `og:image` to the full HTTPS URL for the deployed portrait. The supplied image path is relative because the hosting destination is undecided.

The form posts to [Formspree](https://formspree.io/f/xkgodllq). Name, email and message are required. Subject is optional. A failed submission keeps the draft. A successful response clears it. Verify the destination inbox and any allowed-domain settings in the Formspree dashboard before testing a real delivery. Never add account secrets to static files.

## Verification

- Tested all four designs at widths of 320, 375, 425, 768, 1024, 1440 and 1920 CSS pixels in Chromium. A 390-pixel test covered the single-file snapshot.
- Checked anchor highlighting, menu dismissal, keyboard operation, theme persistence, image decoding, project dialogs and focus restoration. A temporary fourth project verified category filtering. The temporary entry is excluded from the portfolio.
- Tested form validation, delayed success, duplicate-submit protection, a rejected response, invalid JSON and a network failure with simulated responses. No live message was sent.
- Tested both clipboard paths with simulated clipboard permissions. The résumé was checked as a local PDF and as embedded data in the standalone preview.
- Automated axe-core 4.14.1 scans at 375 and 1440 pixels in both modes of all four designs found zero violations in the selected WCAG A and AA rules. This is a partial accessibility assessment.
- The three GitHub repositories and both demo pages returned successful responses. The previous QuizGen Pages URL returned 404. The updated Vercel link came from the repository homepage. The Voice Command Calculator demo responded successfully on retest after an intermittent timeout. LinkedIn blocked automated verification, so the original URL is preserved.
- Lighthouse could not launch its local Chrome executable. Performance, accessibility, best practices and SEO scores remain unmeasured. To measure them later, open the HTTP preview in Chrome and use **DevTools → Lighthouse** on mobile and desktop. Live hosting and cross-browser testing are still pending.

## Credits

Inter, Fraunces, DM Mono and Space Grotesk are bundled locally with the matching SIL Open Font License files in `assets/`. Selected technology icons come from Simple Icons under CC0, with the license in `assets/Simple-Icons-License.md`. Product names and marks belong to their respective owners.
