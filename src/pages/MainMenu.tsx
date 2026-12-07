import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Button from 'react-bootstrap/Button';

interface MainMenuProps {
    onStart: () => void;
}

function MainMenu({ onStart }: MainMenuProps) {
    return (
        <Container
            fluid
            className="position-fixed top-0 start-0 vh-100 d-flex align-items-center justify-content-center px-3"
        >
            <Row className="w-100 justify-content-center">
                <Col xs={12} sm={10} md={8} lg={6} className="d-flex flex-column align-items-center text-center gap-3">
                    <Image
                        src="/assets/logo.png"
                        alt="The Life Trail logo"
                        width={100}
                        height={100}
                        fluid
                    />
                    <div>
                        <h1 className="fw-bold mb-3">THE LIFE TRAIL</h1>
                        <p className="mb-0">a game about making important financial decisions in life (risk free!)</p>
                    </div>
                    <Button variant="dark" size="sm" onClick={onStart}>
                        Start Game
                    </Button>
                    <Button variant="secondary" size="sm" onClick={onStart}>
                        About Us
                    </Button>
                </Col>
            </Row>
        </Container>
    );
}

export default MainMenu;