import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

interface CharacterPageProps {
    onBack: () => void;
    onContinue: () => void;
}

function CharacterPage({ onBack, onContinue }: CharacterPageProps) {
    return (
        <Container
            fluid
            className="position-fixed top-0 start-0 vh-100 d-flex align-items-center justify-content-center px-3"
        >
            <Row className="w-100 justify-content-center">
                <Col xs={12} sm={10} md={8} lg={6} className="d-flex flex-column align-items-center text-center gap-3">
                    <q>
                        The Life Trail is a game that simulates the financial decisions we make in life,
                        allowing players to explore the consequences of their choices in a risk-free environment.
                    </q>
                    <div className="d-flex gap-2">
                        <Button variant="secondary" size="sm" onClick={onBack}>
                            Back
                        </Button>
                        <Button variant="dark" size="sm" onClick={onContinue}>
                            Continue
                        </Button>
                    </div>
                </Col>
            </Row>
        </Container>
    );
}

export default CharacterPage;