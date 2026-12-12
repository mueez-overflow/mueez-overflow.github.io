# Abdul Mueez · Portfolio

Open `index.html` to preview the site. No package manager, build step, or local server is needed. Keep `index.html`, `site.css`, `site.js`, `favicon.svg`, `observer-coast.gif`, and the entire `assets/` folder together in the GitHub Pages publishing root. Preserve the repository’s Git history, settings, and any separate backups.

## Routine edits

| To change | Edit |
| --- | --- |
| Bio, links, publications, positions, degrees, teaching | `index.html` |
| Downloadable CV | Replace `assets/Abdul_Mueez_CV.pdf` using exactly the same filename |
| Research figures | Put the files in `assets/research/` and reference them in the article |
| Portrait | Replace `observer-coast.gif` and `assets/observer-still.jpg`. Update the alt text and dimensions if needed |
| Last updated date | Change the date and visible month inside the footer’s `<time>` |
| Colors, fonts, spacing, mobile layout | `site.css` |
| Theme, menu, navigation highlighting, animation and image comparisons | `site.js` |

The CV is a standalone PDF. Updating a web entry does not change the PDF. ClassX has a separate site at [mueez-overflow.github.io/classx/](https://mueez-overflow.github.io/classx/). Keep that project separate. The two typefaces load from Google Fonts with system fallbacks.

## Add or remove a paper

In `index.html`, search for `<!-- RESEARCH`. Copy one complete block through its closing `</article>`, or remove that block to delete an entry. Reordering blocks changes the display order. Use a unique lowercase ID so the paper has a stable link like `#gdi`. Delete any unused image files after checking that no other entry references them.

For a new paper, paste this inside the research section above the first article. Replace the sample text and links. Remove any lines that do not apply, including the whole links row if the paper is private.

```html
<article class="paper" id="short-paper-name">
  <div class="summary">
    <p class="venue">Venue · Year</p>
    <h3>Paper title</h3>
    <p class="authors"><strong>A. Mueez</strong>, Coauthor</p>
    <p>What I did and what I found.</p>
    <div class="links">
      <a href="https://example.org/paper">Paper</a>
      <a href="https://example.org/code">Code</a>
    </div>
  </div>
  <figure>
    <img loading="lazy" src="assets/research/example.jpg" alt="What the figure shows">
  </figure>
</article>
```

For a text-only entry, delete the figure. For a compact manuscript, copy the SolarVQA article instead. When a manuscript is published, move its article into selected research, change its status and heading level, and add the paper link. Remove a group heading if its last entry moves out.

### Optional image comparison

Replace the figure above with this pattern. Each `data-label` creates a button. Add or remove frames as needed. Use `data-start` on one frame to display it first. Images with matching dimensions keep the page steady. For recorded predictions, keep the reading inside the matching frame as in the gauge example.

```html
<figure class="viewer" aria-label="Compare the input and prediction">
  <div class="frames" aria-live="polite">
    <div data-label="Input"><img src="assets/research/input.jpg" alt="Describe the input"></div>
    <div data-label="Result" data-start><img src="assets/research/result.jpg" alt="Describe the result"></div>
  </div>
</figure>
```

The gauge examples are recorded outputs from Figure C.1 of the behavioral audit, Qwen2.5-VL-7B, seed 0. The other comparisons come from Figure 3 of the defect isolation paper, Figure 4 of the grain sizing paper, and Figure 4 of SynSpill.

## Positions and sections

Copy or remove an entire `<article class="row">` for a position or degree. Each earlier position is one `<details>` block. To add a top-level section, give it a unique ID and add a matching link inside `<nav id="nav">` in the same order. Keep the legacy anchors `#publications` and `#projects` on the Research and Teaching headings for old bookmarks.

Before publishing, open the page at a wide and narrow window size. Test the menu, PDF, paper links, ClassX, image controls, and both themes. GitHub Pages filenames are case-sensitive.
