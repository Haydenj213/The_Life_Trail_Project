import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';

interface MilestonePageProps {
    onStart: () => void;
}

function MilestonePage({ onStart }: MilestonePageProps) {
    const [selectedMilestone, setSelectedMilestone] = useState(0);
    const milestones = [
        {
            title: 'The Beginning',
            text: "Congratulations! You've graduated high school. Now, it's time to decide what to do next with your life.",
        },
        {
            title: 'Building Independence',
            text: "You've landed your first full-time job! Now it's time you learn how to manage your finances.",
        },
        {
            title: 'Career and Financial Growth',
            text: 'Experience the challenges of balancing career growth, financial responsibilities, and personal life.',
        },
        {
            title: 'Financial Responsibilities',
            text: 'Life is full of surprises. Are you confident in your financial decisions and prepared for the unexpected?',
        },
        {
            title: 'Preparing for Retirement',
            text: 'Learn how to contribute towards retirement, experience market changes, and decide when to retire. Your financial decisions will impact your retirement lifestyle.',
        },
    ];
    const milestone = milestones[selectedMilestone];

    return (
        <Container
            fluid
            className="position-fixed top-0 start-0 vh-100 d-flex align-items-center justify-content-center px-3"
        >
            <Row className="w-100 justify-content-center">
                <Col xs={12} sm={10} md={8} lg={6} className="d-flex flex-column align-items-center text-center gap-3">
                    <div className="d-flex flex-wrap justify-content-center gap-3 mb-3" role="group" aria-label="Choose a milestone">
                        {milestones.map((item, index) => (
                            <Button
                                key={item.title}
                                variant={selectedMilestone === index ? 'dark' : 'outline-dark'}
                                aria-pressed={selectedMilestone === index}
                                onClick={() => setSelectedMilestone(index)}
                                className="rounded-circle p-2 m-4 d-flex align-items-center justify-content-center"
                                style={{ width: '3rem', height: '3rem' }}
                            >
                                {index + 1}
                            </Button>
                        ))}
                    </div>
                    <div>
                        <h1>
                            Milestone {selectedMilestone + 1}
                            <br />
                            <small className="text-muted">{milestone.title}</small>
                        </h1>
                        <q className="border border-dark p-3 m-3 d-block">
                            {milestone.text}
                        </q>
                    </div>
                    <Button variant="dark" size="sm" onClick={onStart}>
                        Continue
                    </Button>
                </Col>
            </Row>
        </Container>
    );
}

export default MilestonePage;