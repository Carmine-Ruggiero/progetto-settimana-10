const regions = new Intl.DisplayNames(["it"], { type: "region" });
export const countryName = (code) => regions.of(code); // "IT" -> "Italia"

// Orario locale della città: unix e tz (offset) sono in secondi
export function cityTime(unix, tz) {
  return new Date((unix + tz) * 1000).toLocaleTimeString("it-IT", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

export function cityDay(unix, tz) {
  return new Date((unix + tz) * 1000).toLocaleDateString("it-IT", {
    day: "2-digit",
    month: "2-digit",
    timeZone: "UTC",
  });
}

// "6 ore fa", "tra 2 ore"
const rtf = new Intl.RelativeTimeFormat("it", { numeric: "auto" });
export function fromNow(unix) {
  const hours = Math.round((unix * 1000 - Date.now()) / 3_600_000);
  return rtf.format(hours, "hour");
}
