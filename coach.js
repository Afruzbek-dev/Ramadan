function generateRamadanReflection({
  day,
  prayers = {},
  saharlik = false,
  iftar = false,
  quranMinutes = 0,
  notes = "",
} = {}) {
  const prayerNames = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
  const completedPrayers = prayerNames.filter((name) => prayers[name]);
  const missedPrayers = prayerNames.filter((name) => !prayers[name]);

  const activitiesCompleted =
    completedPrayers.length +
    (saharlik ? 1 : 0) +
    (iftar ? 1 : 0) +
    (quranMinutes > 0 ? 1 : 0);
  const totalActivities = prayerNames.length + 3;
  const mostCompleted = activitiesCompleted >= Math.ceil(totalActivities * 0.7);

  const reflection = day
    ? `Day ${day} is another gentle step in your Ramadan journey.`
    : "Today is another gentle step in your Ramadan journey.";

  let observation = "";
  if (missedPrayers.length > 0) {
    observation =
      "Some prayers were missed, and that's okay—each day is a fresh chance.";
  } else if (quranMinutes === 0) {
    observation =
      "Your prayers and meals are steady, and the Quran can be a small next addition.";
  } else if (mostCompleted) {
    observation = "Most of your intentions showed up today, which is beautiful.";
  } else {
    observation = "You showed up for what you could today.";
  }

  const encouragement = mostCompleted
    ? "Your consistency matters more than perfection, keep going with a soft heart."
    : "Allah sees your effort, even in small steps, and that counts.";

  let suggestion = "";
  if (quranMinutes === 0) {
    suggestion = "Tomorrow, set just 5 quiet minutes for Quran after a prayer.";
  } else if (missedPrayers.length > 0) {
    suggestion =
      "Tomorrow, choose one prayer to anchor on time and let it guide the rest.";
  } else {
    suggestion = "Tomorrow, keep your routine and add one short dua of gratitude.";
  }

  const noteLine = notes.trim()
    ? `I hear your note: ${notes.trim()}.`
    : null;

  return [reflection, observation, encouragement, noteLine, suggestion]
    .filter(Boolean)
    .join(" ");
}

module.exports = {
  generateRamadanReflection,
};
