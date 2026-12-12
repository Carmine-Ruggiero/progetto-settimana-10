import { useEffect, useState } from "react";
import { Card, Row, Col } from "react-bootstrap";
import { fetchCityInfo } from "../api/cityInfo";

export default function CityInfo({ city }) {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    let ignore = false;
    setInfo(null);

    fetchCityInfo(city)
      .then((d) => !ignore && setInfo(d))
      .catch(() => !ignore && setInfo(null));

    return () => {
      ignore = true;
    };
  }, [city]);

  // se non ci sono informazioni, non mostro nulla
  if (!info) return null;

  return (
    <Card className="card-peach border-0 overflow-hidden">
      <Row className="g-0">
        {info.thumbnail && (
          <Col md={4}>
            <img
              src={info.thumbnail.source}
              alt={info.title}
              className="w-100 h-100 object-fit-cover"
            />
          </Col>
        )}
        <Col md={info.thumbnail ? 8 : 12}>
          <Card.Body>
            <Card.Title>{info.title}</Card.Title>
            <Card.Text className="small">{info.extract}</Card.Text>
            <a
              href={info.content_urls.desktop.page}
              target="_blank"
              rel="noreferrer"
              className="small"
            >
              Fonte: Wikipedia
            </a>
          </Card.Body>
        </Col>
      </Row>
    </Card>
  );
}