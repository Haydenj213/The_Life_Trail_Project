import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Navbar from 'react-bootstrap/Navbar';
import { useState } from 'react';

interface GameScenarioProps {
    onStart: () => void;
    onEnd: () => void;
}

function GameScenario({ onStart, onEnd }: GameScenarioProps) {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const options = [
        {
            id: 'college',
            title: 'Attend college',
            description: 'Invest in a degree while planning for tuition and living costs.',
        },
        {
            id: 'training',
            title: 'Choose career training',
            description: 'Learn a trade or profession with a focused training program.',
        },
        {
            id: 'work',
            title: 'Start working',
            description: 'Begin earning now and build experience on the job.',
        },
        {
            id: 'gap-year',
            title: 'Take a gap year',
            description: 'Explore your interests before committing to a longer-term path.',
        },
    ];

    return (
        <Container
            fluid
            className="position-fixed top-0 start-0 vh-100 overflow-auto p-0"
        >
            <Row className="g-0 min-vh-100">
                <Col xs={12} md={4} lg={3} xl={2} className="bg-body-secondary border-end">
                    <Navbar aria-label="Milestone and financial overview" className="h-100 flex-column align-items-stretch p-3 p-lg-4">
                        <Navbar.Brand className="mb-4 fw-bold">THE LIFE TRAIL</Navbar.Brand>
                        <h3 className="h5 mb-4">Milestone 1 - The Beginning</h3>
                        <h3 className="h6 text-uppercase text-secondary mb-3">Financial Overview</h3>
                        <dl className="d-grid gap-3 mb-0">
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
                            <div className="d-flex justify-content-between gap-3 pt-1">
                                <Button variant="outline-dark" size="sm" onClick={onEnd}>
                                    Quit Game
                                </Button>
                            </div>
                        </dl>
                    </Navbar>
                </Col>
                <Col xs={12} md={8} lg={9} xl={10} className="d-flex align-items-center justify-content-center p-4 p-lg-5">
                    <div className="w-100" style={{ maxWidth: '42rem' }}>
                        <p className="text-uppercase text-secondary fw-semibold mb-2">Scenario 1</p>
                        <h1 className="mb-3">Life after High School</h1>
                        <p className="lead mb-4">
                            You have several paths ahead of you, but each comes with different costs, opportunities, and challenges. What will you choose?
                        </p>
                        <Form className="mb-4">
                            <fieldset className="border-0 p-0 m-0">
                                <legend className="h5 mb-3">Choose your next step</legend>
                                <Row xs={1} md={2} className="g-3">
                                    {options.map((option) => (
                                        <Col key={option.id}>
                                            <Card
                                                as="label"
                                                className={`h-100 ${selectedOption === option.id ? 'border-dark bg-body-tertiary' : ''}`}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <Card.Body className="d-flex align-items-start gap-3">
                                                    <Form.Check.Input
                                                        type="radio"
                                                        name="scenario-option"
                                                        value={option.id}
                                                        checked={selectedOption === option.id}
                                                        onChange={() => setSelectedOption(option.id)}
                                                        className="mt-1 flex-shrink-0"
                                                    />
                                                    <div>
                                                        <Card.Title as="h2" className="h6 mb-1">
                                                            {option.title}
                                                        </Card.Title>
                                                        <Card.Text className="mb-0">
                                                            {option.description}
                                                        </Card.Text>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    ))}
                                </Row>
                            </fieldset>
                        </Form>
                        <Button variant="dark" onClick={onStart} disabled={selectedOption === null}>
                            Continue
                        </Button>
                    </div>
                    <div>
                        
                    </div>
                </Col>
            </Row>
        </Container>
    );
}

export default GameScenario;