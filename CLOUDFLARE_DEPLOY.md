# LZY Works - Cloudflare Pages deployment

This is a static HTML/CSS/JavaScript website. No framework or build step is required.

## Cloudflare Pages settings
- Connect the GitHub repository containing these files.
- Production branch: `main`
- Framework preset: `None`
- Build command: leave blank (or `exit 0`)
- Build output directory: `/` (the repository root)

Ensure `index.html`, `styles.css`, `script.js`, and `assets/` are at the repository root.

## Custom domain
After the first successful deployment, open the Pages project > Custom domains > Set up a custom domain. Add the registered domain and follow Cloudflare's DNS instructions. For an apex domain, the domain must be active as a Cloudflare zone with Cloudflare nameservers.

Do not remove the old Netlify deployment until the Cloudflare deployment and custom domain have both been tested.
