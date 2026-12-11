import {
  Sun, CloudSun, Cloud, CloudRain, CloudLightning, CloudSnow, CloudFog, Sunrise, Sunset,
} from "lucide-react";
import { countryName, cityTime, fromNow } from "../utils/format";

const ICONS = {
  "01": Sun, "02": CloudSun, "03": Cloud, "04": Cloud, "09": CloudRain,
  "10": CloudRain, "11": CloudLightning, "13": CloudSnow, "50": CloudFog,
};

export default function SidePanel({ current }) {
  const { name, sys, main, weather, timezone } = current;
  const Icon = ICONS[weather[0].icon.slice(0, 2)] ?? Cloud;
  const nowUnix = Math.floor(Date.now() / 1000);

  return (
    <>
      <div className="d-flex justify-content-between">
        <div>
          <h2 className="fw-normal mb-0">{name}</h2>
          <p className="fs-5 text-secondary">{countryName(sys.country)}</p>
        </div>
        <span className="fs-5">{cityTime(nowUnix, timezone)}</span>
      </div>

      <Icon className="big-icon" size={180} strokeWidth={1.5} />

      <p className="fs-3 mt-4 mb-0">{Math.round(main.temp)} °C</p>
      <p className="small mb-4">{weather[0].description}</p>

      <h3 className="h5 fw-normal mb-3">Alba e tramonto</h3>
      <SunRow icon={Sunrise} label="Alba" unix={sys.sunrise} tz={timezone} />
      <SunRow icon={Sunset} label="Tramonto" unix={sys.sunset} tz={timezone} />
    </>
  );
}

function SunRow({ icon: Icon, label, unix, tz }) {
  return (
    <div className="bg-secondary bg-opacity-25 rounded-3 p-3 mb-3 d-flex align-items-center gap-3">
      <Icon size={28} />
      <div className="flex-grow-1">
        <small className="d-block">{label}</small>
        <strong className="fs-5">{cityTime(unix, tz)}</strong>
      </div>
      <small>{fromNow(unix)}</small>
    </div>
  );
}