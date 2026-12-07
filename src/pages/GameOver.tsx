import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";
import Button from "react-bootstrap/esm/Button";
import Dashboard from "../components/Dashboard";

interface GameOverUIProps
{
    onRestart: () => void;
    onMainMenu: () => void;
}

const GameOverUI = ({ onRestart, onMainMenu }: GameOverUIProps) => {
    return (
        <Container
            fluid
            className="position-fixed top-0 start-0 vh-100 d-flex align-items-center justify-content-center px-3"
        >
            <Row className="w-100 justify-content-center">
                <Col xs={12} sm={10} md={8} lg={6} className="d-flex flex-column align-items-center text-center gap-3">
                    <div className="menu-ui">
                        <h1>Game Over</h1>
                        <Dashboard />
                        <p className="mb-3">Would you like to play again or return to the main menu?</p>
                        <div>
                            <Button className="button" onClick={onRestart}>
                                Play Again
                            </Button>
                            <Button className="button" onClick={onMainMenu}>
                                Main Menu
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>    
    );
};

export default GameOverUI;
