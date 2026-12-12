import { useState } from "react";
import { Row, Col, Form, InputGroup, Button } from "react-bootstrap";
import { Search, X } from "lucide-react";

const QUICK = ["New York", "Londra", "Parigi", "Napoli"];

export default function Header({ city, onSearch }) {
  const [text, setText] = useState(city); // stato locale: solo il testo dell'input
  const today = new Date();

  function handleSubmit(e) {
    e.preventDefault();
    const value = text.trim();
    if (value) onSearch(value);
  }

  function pick(name) {
    setText(name);
    onSearch(name);
  }

  return (
    <Row className="align-items-center g-3">
      <Col xs="auto">
        <h1 className="h5 fw-bold text-capitalize mb-0">
          {today.toLocaleDateString("it-IT", { month: "long", year: "numeric" })}
        </h1>
        <small className="text-muted">
          {today.toLocaleDateString("it-IT", {
            weekday: "long", day: "numeric", month: "long", year: "numeric",
          })}
        </small>
      </Col>

      <Col xs={12} md="auto">
        <Form onSubmit={handleSubmit}>
          <InputGroup className="search-box rounded-pill px-2">
            <InputGroup.Text className="bg-transparent border-0">
              <Search size={18} />
            </InputGroup.Text>
            <Form.Control
              className="bg-transparent border-0 shadow-none"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Cerca una città"
            />
            {text && (
              <Button variant="link" className="text-dark" onClick={() => setText("")}>
                <X size={14} />
              </Button>
            )}
          </InputGroup>
        </Form>
      </Col>

      <Col xs="auto" className="d-flex gap-1">
        {QUICK.map((name) => (
          <Button
            key={name}
            size="sm"
            variant={name.toLowerCase() === city.toLowerCase() ? "warning" : "link"}
            className={
              name.toLowerCase() === city.toLowerCase()
                ? "rounded-pill"
                : "rounded-pill text-secondary text-decoration-none"
            }
            onClick={() => pick(name)}
          >
            {name}
          </Button>
        ))}
      </Col>
    </Row>
  );
}
