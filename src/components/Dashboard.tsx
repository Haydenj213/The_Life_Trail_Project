import Card from 'react-bootstrap/esm/Card';

function Dashboard() {

    return (
        <Card className="mb-3">
            <Card.Header className="fw-bold">Gameplay Overview</Card.Header>
            <Card.Body>
                    <div className="d-flex justify-content-between gap-3 border-bottom pb-2">    
                        <dt className="fw-normal">Savings</dt>
                        <dd className="fw-semibold mb-0">$4,250</dd>
                    </div>
                    <div className="d-flex justify-content-between gap-3 border-bottom pb-2">
                        <dt className="fw-normal">Earnings</dt>
                        <dd className="fw-semibold mb-0">$16,000 / yr</dd>
                    </div>
                    <div className="d-flex justify-content-between gap-3 border-bottom pb-2">
                        <dt className="fw-normal">Debt</dt>
                        <dd className="fw-semibold mb-0">$0</dd>
                    </div>
                    <div className="d-flex justify-content-between gap-3 border-bottom pb-2">
                        <dt className="fw-normal">Investments</dt>
                        <dd className="fw-semibold mb-0">$0</dd>
                    </div>
                    <div className="d-flex justify-content-between gap-3 border-bottom pb-2">
                        <dt className="fw-normal">Retirement</dt>
                        <dd className="fw-semibold mb-0">$0</dd>
                    </div>
                    <div className="d-flex justify-content-between gap-3 pt-1">
                        <dt className="fw-semibold">Net worth</dt>
                        <dd className="fw-bold mb-0">$0</dd>
                    </div>
            </Card.Body>
            <Card.Footer className="text-muted text-center">
                <p className="mb-0">You have reached the end of the game. Thank you for playing!</p>
                <small><i>Note: The values shown above are only a simulation and does not reflect your actual financial situation.</i></small>
            </Card.Footer>
        </Card>
    );
}

export default Dashboard;
