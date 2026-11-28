# ElevenLabs voice connection

The FreshGPT demo uses the public agent ID in `app.js` with the official `@elevenlabs/client` JavaScript SDK. Conversations start in WebRTC voice mode only after the visitor clicks **Start talking** and grants browser microphone access. **Exit voice** ends the session and returns the visitor to the top of the website.

The agent must remain public with authentication disabled. If a domain allowlist is enabled, include `freshgpt-kitchen-demo.vercel.app`. The agent uses its saved system prompt and first message; the demo does not send runtime overrides.

The kitchen inventory and expiry dates are sample demo data. The camera scan and expiry recognition are not connected to a physical device.
