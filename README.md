# porkiedev.com frontend

Rebuilt from the compiled bundle of porkiedev-domain-website.

    npm ci           # needs Node 24 (24.24.0 or newer)
    npm run dev      # local dev server
    npm run build    # output in dist/
    npm run lint
    npm audit        # check for known vulnerabilities

To publish: replace the contents of the web server repo's `assets/root/` with the contents of `dist/`.

- `src/pages/`        RootLayout (header, footer), Home, AboutMe
- `src/data/hobbies.tsx`  text for the hobby sections
- `src/App.tsx`       routes
