import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';

interface CharacterPageProps {
    onBack: () => void;
    onContinue: () => void;
}

function CharacterPage({ onBack, onContinue }: CharacterPageProps) {
    const ageRenderTooltip = (props: any) => (
        <Tooltip id="button-tooltip" {...props}>
            Your age is set to 18 for this game. You will progress through life stages as you make decisions.
        </Tooltip>
    );
    const gpaRenderTooltip = (props: any) => (
        <Tooltip id="button-tooltip" {...props}>
            Your GPA is your academic performance indicator. It will affect your scholarship opportunities.
        </Tooltip>
    );
    const savingsRenderTooltip = (props: any) => (
        <Tooltip id="button-tooltip" {...props}>
            If you have any savings, enter the amount here. This will help simulate your financial journey.
        </Tooltip>
    );
    const earningRenderTooltip = (props: any) => (
        <Tooltip id="button-tooltip" {...props}>
            If you have a part-time job or any income, enter your annual earning here. This will help simulate your financial journey.
        </Tooltip>
    );
    return (
        <Container
            fluid
            className="position-fixed top-0 start-0 vh-100 d-flex align-items-center justify-content-center"
        >
            <Row>
                <Col>
                    <p>
                        Before we begin, tell us a bit about yourself. This is where your financial journey starts.
                    </p>
                    <Form className="pb-3">
                        <Form.Group controlId="playerName">
                            <Form.Label>Name</Form.Label>
                            <Form.Control type="text" placeholder="Enter your name" />
                        </Form.Group>
                        <Form.Group controlId="playerAge">
                            <Form.Label className="pt-3">Age</Form.Label>
                            <OverlayTrigger placement="right" overlay={ageRenderTooltip}>
                                <Form.Control disabled type="text" placeholder="18" />
                            </OverlayTrigger>
                        </Form.Group>
                        <Form.Group controlId="gpa">
                            <Form.Label className="pt-3">GPA</Form.Label>
                            <OverlayTrigger placement="right" overlay={gpaRenderTooltip}>
                                <Form.Control type="text" placeholder="Enter your GPA" />
                            </OverlayTrigger>
                        </Form.Group>
                        <Form.Group controlId="savings">
                            <Form.Label className="pt-3">Savings</Form.Label>
                            <OverlayTrigger placement="right" overlay={savingsRenderTooltip}>
                                <Form.Control type="text" placeholder="Enter your savings" />
                            </OverlayTrigger>
                        </Form.Group>
                        <Form.Group controlId="earning">
                            <Form.Label className="pt-3">Annual Earning</Form.Label>
                            <OverlayTrigger placement="right" overlay={earningRenderTooltip}>
                                <Form.Control type="text" placeholder="Enter your annual earning" />
                            </OverlayTrigger>
                        </Form.Group>
                    </Form>
                    <div className="d-flex gap-2">
                        <Button variant="secondary" size="sm" onClick={onBack}>
                            Back
                        </Button>
                        <Button variant="dark" size="sm" onClick={onContinue}>
                            Begin my journey!
                        </Button>
                    </div>
                </Col>
            </Row>
        </Container>
    );
}

export default CharacterPage;