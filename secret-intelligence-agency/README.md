# Secret Intelligence Agency — fictional website

The personnel dossier is hidden on initial page load. Search by barcode/ID number or scan the card using the camera. A matching value reveals the dossier; unknown values show a no-record message.

The demo accepts `NY26588FO` and `FBO5566685NY26588FO`. The barcode may encode a different value from the printed text. If it does not match, add the exact decoded value to `ACCEPTED_CODES` in `app.js`.

## Publish with GitHub Pages
1. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to a GitHub repository.
2. Go to Settings → Pages.
3. Select Deploy from a branch, then `main` and `/(root)`.
4. Open the published HTTPS URL on iPhone and allow camera access.

This is a fictional front-end demo, not secure authentication. Anyone who knows an accepted ID can reveal the public record. Do not put sensitive personal information on it.
