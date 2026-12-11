import { Card } from "react-bootstrap";

export default function StatCard({ Icon, Label, value, unit, delta}) {
    const trend = delta >0 ? "danger" : delta <0 ? "success" : "primary";
    const arrow = delta > 0 ? "▲" : delta < 0 ? "▼" : "■";
    
    return(
        <Card className="card-peach border-0 h-100">
            <Card.Body className ="d-flex align-items-center gap-4">
                <Icon size={40} strokeWidth = {2.2} />
                <div className="flex-grow-1"> 
                <small className="text-muted d-block">{Label} </small>   
                 <span className="fs-4 fw-bold"> {value.toFixed(1)}{unit}</span>
                </div>
                <small className="text-muted">
          {Math.abs(delta).toFixed(1)} {unit}{" "}
          <span className={`text-${trend}`}>{arrow}</span>
        </small>
      </Card.Body>
    </Card>
  );
}
                    