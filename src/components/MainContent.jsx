import { Row, Col } from "react-bootstrap";
import { Wind, CloudRain, Thermometer, Droplets } from "lucide-react";
import StatCard from "./StatCard";
import TempChart from "./TempChart";
import CityInfo from "./CityInfo"; // <-- nuova

// Parte 2: tutto il contenuto centrale (4 card + grafico + info città)
export default function MainContent({ current, forecast }) {
  const [next, after] = forecast.list; // prossime due fasce da 3 ore

  const stats = [
    { icon: Wind, label: "Vento", unit: "km/h",
      value: current.wind.speed * 3.6,
      delta: (next.wind.speed - current.wind.speed) * 3.6 },
    { icon: CloudRain, label: "Probabilità di pioggia", unit: "%",
      value: next.pop * 100,
      delta: (after.pop - next.pop) * 100 },
    { icon: Thermometer, label: "Temperatura", unit: "°C",
      value: current.main.temp,
      delta: next.main.temp - current.main.temp },
    { icon: Droplets, label: "Umidità", unit: "%",
      value: current.main.humidity,
      delta: next.main.humidity - current.main.humidity },
  ];

  return (
    <>
      <Row xs={1} md={2} className="g-3">
        {stats.map((s) => (
          <Col key={s.label}>
            <StatCard {...s} />
          </Col>
        ))}
      </Row>
      <TempChart forecast={forecast} />
      <CityInfo city={current.name} /> {/* <-- nuova */}
    </>
  );
}