# Deploy PhishGuard on Render

Create a Blueprint from the GitHub repository using [render.yaml](render.yaml). It defines a Node web service, enables automatic deploys, and checks the home page for service health.

For a manually configured service, use the settings from the same file.

| Setting | Value |
| --- | --- |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm start` |
| Health check path | `/` |
| `NODE_VERSION` | `20.18.0` |
| `NODE_ENV` | `production` |
| `NPM_CONFIG_LEGACY_PEER_DEPS` | `true` |

Commit `package.json` and `package-lock.json` together when dependencies change. If the build fails, review the Render logs and reproduce the install and build locally with the Node version above.

After deployment, open the home page and try a URL and a message. Try the message in a fresh browser session to verify the first-use model download as well as inference.
