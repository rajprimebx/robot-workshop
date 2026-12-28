# Step narration clips

Expected layout:

```
public/audio/steps/<manual-id>/<step-number>.mp3
```

Generate them with:

```
ELEVENLABS_API_KEY=... npm run generate:audio
```

If a clip is missing, the app tries the optional runtime ElevenLabs hook, then the browser Web Speech API.
