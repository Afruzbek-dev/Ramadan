# Ramadan Reflection Coach

A small helper for generating short, gentle Ramadan reflection messages.

## Usage

```js
const { generateRamadanReflection } = require("./coach");

const message = generateRamadanReflection({
  day: 5,
  prayers: {
    fajr: true,
    dhuhr: true,
    asr: false,
    maghrib: true,
    isha: false,
  },
  saharlik: true,
  iftar: true,
  quranMinutes: 0,
  notes: "Felt a bit tired today",
});

console.log(message);
```

The output is a single short paragraph that follows the required tone and structure:

1. Short reflection sentence
2. Gentle observation
3. Encouragement
4. Small actionable suggestion
