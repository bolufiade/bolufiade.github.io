/* Works out the season and time of day in Houston (Central Time).
   Everyone sees the same sky, wherever they are.
   Switch it off and you see the opposite: day turns to night, and
   night turns to a sunset. The season always stays the real one.   */
const Sky = (() => {
  const KEY = "match-houston-time", LAT = 29.76, WEST = 95.37;
  const OPPOSITE = { day: "night", evening: "day", night: "evening" };
  let synced = true;
  try { synced = localStorage.getItem(KEY) !== "off"; } catch (e) {}

  function houston(now) {
    const p = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "numeric", day: "numeric" })
      .formatToParts(now).forEach(x => p[x.type] = +x.value);
    return p;
  }
  // Sunrise and sunset for today's date in Houston, in milliseconds.
  function sun(now) {
    const { year, month, day } = houston(now), r = Math.PI / 180, S = d => Math.sin(d * r);
    const jd = Date.UTC(year, month - 1, day, 18) / 864e5 + 2440587.5;
    const n = Math.round(jd - 2451545.0009 - WEST / 360), j = 2451545.0009 + WEST / 360 + n;
    const m = (357.5291 + 0.98560028 * (j - 2451545)) % 360;
    const l = (m + 1.9148 * S(m) + 0.02 * S(2 * m) + 282.9372) % 360;
    const noon = j + 0.0053 * S(m) - 0.0069 * S(2 * l), dec = Math.asin(S(l) * S(23.44));
    const h = Math.acos((S(-0.833) - S(LAT) * Math.sin(dec)) / (Math.cos(LAT * r) * Math.cos(dec))) / r / 360;
    const ms = x => (x - 2440587.5) * 864e5;
    return { rise: ms(noon - h), set: ms(noon + h) };
  }
  function real(now = new Date()) {
    const { month } = houston(now), { rise, set } = sun(now), t = +now, min = 6e4;
    return {
      season: month < 3 || month === 12 ? "winter" : month < 6 ? "spring" : month < 9 ? "summer" : "fall",
      time: t < rise ? "night" : t < set - 40 * min ? "day" : t < set + 45 * min ? "evening" : "night"
    };
  }
  return {
    real, sun,
    look(now) { const r = real(now); return Sky.override || (synced ? r : { season: r.season, time: OPPOSITE[r.time] }); },
    clock: (now = new Date()) => now.toLocaleTimeString("en-US", { timeZone: "America/Chicago", hour: "numeric", minute: "2-digit" }),
    get synced() { return synced; },
    set synced(v) { synced = v; try { localStorage.setItem(KEY, v ? "on" : "off"); } catch (e) {} },
    override: null
  };
})();
document.documentElement.dataset.time = Sky.look().time;
