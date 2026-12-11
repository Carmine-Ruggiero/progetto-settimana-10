import { useEffect, useState } from "react";
import { Container, Row, Col, Alert, Spinner } from "react-bootstrap";
import Header from "./api/components/Header";           // parte 1
import MainContent from "./api/components/MainContent"; // parte 2
import SidePanel from "./api/components/SidePanel";     // parte 3
import { fetchWeather } from "./api/components/weather";

// App non disegna nulla di suo: tiene lo stato, fa la fetch e smista i dati.
export default function App() {
  const [city, setCity] = useState("Bergamo");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    fetchWeather(city)
      .then((d) => !ignore && setData(d))
      .catch((e) => {
        if (!ignore) {
          setError(e.message);
          setData(null);
        }
      })
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [city]);

  return (
    <Container fluid className="p-0">
      <Row className="g-0 min-vh-100">
        <Col lg={9} className="p-4 d-flex flex-column gap-3">
          <Header city={city} onSearch={setCity} />

          {error && <Alert variant="danger">{error}</Alert>}
          {loading && !data && <Spinner animation="border" role="status" />}

          {data && <MainContent current={data.current} forecast={data.forecast} />}
        </Col>

        {data && (
          <Col lg={3} className="side p-4">
            <SidePanel current={data.current} />
          </Col>
        )}
      </Row>
    </Container>
  );
}
