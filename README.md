# porkiedev.com frontend

The website (React + Vite) and the small Rust server that hosts it.

- `src/`            the website: `pages/` (layout, Home, AboutMe, Ai), `data/hobbies.tsx`, `theme.ts`
- `server/`         `porkiedev-frontend-server`, an actix-web server for `dist/`

Needs Node 24+ and Rust (rustup).

    npm ci              # install
    npm run dev         # work on the website, with live reload
    npm run serve       # build the site and run the real server on :8080
    npm run lint

The server serves `dist/`, answers any unknown path with `index.html` so routes
like `/aboutme` survive a reload, compresses responses, and lets browsers cache
`/assets/*` for a year (the file names change on every build). Settings are
environment variables: `SITE_DIR` (default `dist`), `BIND` (default
`0.0.0.0:8080`), `RUST_LOG` (default `info`).

## Deploying to the Debian LXC

One-time setup: `rustup target add x86_64-unknown-linux-musl`. Builds use it so
the binary is fully static and runs on any Debian release.

    npm run build && npm run build:server

    ssh root@<lxc> mkdir -p /opt/porkiedev-frontend
    rsync -a --delete dist/ root@<lxc>:/opt/porkiedev-frontend/dist/
    scp server/target/x86_64-unknown-linux-musl/release/porkiedev-frontend-server root@<lxc>:/opt/porkiedev-frontend/new-server
    ssh root@<lxc> 'cd /opt/porkiedev-frontend && mv new-server porkiedev-frontend-server && systemctl try-restart porkiedev-frontend-server'

First time only, install the service (serves on port 80):

    scp server/porkiedev-frontend-server.service root@<lxc>:/etc/systemd/system/
    ssh root@<lxc> 'systemctl daemon-reload && systemctl enable --now porkiedev-frontend-server'

The binary is uploaded under a temporary name and swapped in because a running
executable can't be overwritten. A website-only change takes effect without a
restart. Logs: `journalctl -u porkiedev-frontend-server -f`.
