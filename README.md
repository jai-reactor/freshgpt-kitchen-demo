# FreshGPT — Smart Kitchen Demo

**Live demo:** https://freshgpt-kitchen-demo.vercel.app

FreshGPT is a product demo for a smart kitchen companion that helps households waste less food. A camera-enabled countertop device is designed to recognize groceries and read expiry dates; a voice assistant then helps people prioritize ingredients, choose recipes, and cook one step at a time.

## What the demo shows

- A sample fridge list ordered by what to use soonest.
- A recipe suggestion based on the sample inventory.
- An inline ElevenLabs voice conversation with a clear **Exit voice** control.
- The supplied FreshGPT hardware reference image.

The listed groceries, dates, and scan state are illustrative. The camera and expiry recognition are not connected to a physical device or live inventory database.

## Try the voice assistant

1. Open the live demo over HTTPS.
2. In the Voice Assistant panel, choose **Start talking** and allow microphone access.
3. Ask what to use first, request a recipe from the fridge, or ask for one cooking step at a time. You can ask the agent to repeat, slow down, or suggest a substitution.
4. Choose **Exit voice** to end the call and return to the top of the website.

The browser connects to the public ElevenLabs agent using the JavaScript SDK and WebRTC. The agent must have authentication disabled; if its domain allowlist is enabled, allow `freshgpt-kitchen-demo.vercel.app`. No ElevenLabs API key is exposed in the browser.

## Run locally

From the project directory, serve the files over localhost:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Allow microphone access when you start a voice session.

## Files

- `index.html` — demo page structure.
- `styles.css` — responsive visual design.
- `app.js` — inline ElevenLabs voice session and exit controls.
- `assets/freshgpt-device.jpg` — supplied product reference image.
