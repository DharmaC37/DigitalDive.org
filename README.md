# DigitalDive.org

Static tech review and buying guide site built for GitHub Pages (Jekyll).

## Adding a New Article

1. Copy `_ARTICLE_TEMPLATE.md` or use a finished `.md` file.
2. Save it inside `_posts/` with the naming format:
   `YYYY-MM-DD-article-title-slug.md` (lowercase with dashes).
3. Commit and push to GitHub. GitHub Pages automatically rebuilds the site in ~60 seconds.

## Categories

Valid `category_slug` values configured in `_config.yml`:
- `pc-and-desk` (PC & Desk)
- `audio` (Audio)
- `home-tech` (Home Tech)
- `buying-guides` (Buying Guides)

## Custom Domain (GoDaddy DNS for DigitalDive.org)

Add these DNS records in GoDaddy (delete any existing parked `@` A records first):

| Type | Name | Value |
| :--- | :--- | :--- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `<your-github-username>.github.io` |
