# PhishGuard

PhishGuard is a Next.js web app for assessing suspicious messages and URLs. It shows a risk score, an explanation, and the indicators it found.

- **Message analysis** uses Transformers.js for zero-shot classification and sentiment analysis, alongside text patterns. The browser downloads the models when first needed and runs inference on-device.
- **URL analysis** scores structural features and suspicious patterns. It parses the URL in your browser without visiting it.

A low risk score is an estimate. Independently verify unfamiliar senders and links before interacting with them.

## Run locally

Use Node.js 20 and npm, matching the [Render configuration](render.yaml).

```bash
git clone https://github.com/Ameya2606/Phishguard.git
cd Phishguard
npm ci --include=dev --legacy-peer-deps
npm run dev
```

Open http://localhost:3000. Select the message or URL tab, enter the content, and run the analysis. Message analysis needs an internet connection to fetch the model files on first use.

To run a production build locally, use `npm run build` followed by `npm start`. For hosting instructions, see [Render deployment](DEPLOYMENT.md).

## Source layout

- `src/app/` contains the Next.js entry point and layout.
- `src/components/phish-guard/` contains the analysis form and results UI.
- `src/lib/local-analyzer.ts` routes input to `message-analyzer.ts` or `url-analyzer.ts`.

## Project records

- [Software requirements specification](SRS-PhishGuard.md)
- [Survey results](survey-results.md)
