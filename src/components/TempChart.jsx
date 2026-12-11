import { Card } from "react-bootstrap";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from "recharts";
import { cityDay } from "../utils/format";

export default function TempChart({ forecast }) {
  const tz = forecast.city.timezone;

  // forecast a step di 3 ore: 1 ogni 8 = stessa ora nei giorni seguenti
  const points = forecast.list
    .filter((_, i) => i % 8 === 0)
    .map((item) => ({
      day: cityDay(item.dt, tz),
      temperatura: Math.round(item.main.temp),
    }));

  const now = new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });

  return (
    <Card className="card-peach border-0">
      <Card.Body>
        <Card.Title as="h6" className="fw-normal">
          Temperature intorno alle {now} nei prossimi giorni
        </Card.Title>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={points}>
            <defs>
              <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2ec4a6" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#2ec4a6" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" fontSize={12} />
            <YAxis unit="°" width={35} fontSize={12} />
            <Tooltip formatter={(v) => `${v} °C`} />
            <Area type="monotone" dataKey="temperatura"
                  stroke="#2ec4a6" strokeWidth={2} fill="url(#fill)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card.Body>
    </Card>
  );
}
