import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Carousel from 'react-bootstrap/Carousel';
import { useState } from 'react';

interface IntroPageProps {
    onBack: () => void;
    onContinue: () => void;
}

function IntroPage({ onBack, onContinue }: IntroPageProps) {
    const [index, setIndex] = useState(0);

    const handleSelect = (selectedIndex: number) => {
        setIndex(selectedIndex);
    };

    return (
        <Carousel
            activeIndex={index}
            onSelect={handleSelect}
            interval={null}
            controls
            indicators
            className="intro-carousel position-fixed top-0 start-0 w-100 vh-100"
        >
            <Carousel.Item className="h-100">
                <Container fluid className="h-100 d-flex align-items-center justify-content-center px-3">
                    <Row className="w-100 justify-content-center">
                        <Col xs={12} sm={10} md={8} lg={6} className="text-center">
                            <h2 className="mb-3">Welcome to The Life Trail</h2>
                            <p>
                                Explore financial decisions and see their consequences in a risk-free environment.
                            </p>
                            <Button variant="secondary" size="sm" onClick={onBack}>
                                Back
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </Carousel.Item>
            <Carousel.Item className="h-100">
                <Container fluid className="h-100 d-flex align-items-center justify-content-center px-3">
                    <Row className="w-100 justify-content-center">
                        <Col xs={12} sm={10} md={8} lg={6} className="d-flex flex-column align-items-center text-center gap-3">
                            <h2>Make Your Choices</h2>
                            <p className="mb-0">
                                Follow the trail and decide how you want to handle money at each stage of life.
                            </p>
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
            </Carousel.Item>
        </Carousel>
    );
}

export default IntroPage;