"use client";

import { Container , Row, Col, Image } from "react-bootstrap";

function ServiceSection() {
    return (
        <Container className="my-5">
            <Row>
                <Col md={4} className="mb-3 text-center py-3">
                <Image src="/images/patrik.jpeg" alt="Service 1" fluid />
                <h3>Services 1</h3>
                <p>Description of Services 1</p>
                </Col>
                <Col md={4} className="mb-3 text-center py-3">
                <Image src="/images/patrik2.jpeg" alt="Service 2" fluid />
                <h3>Services 2</h3>
                <p>Description of Services 2</p>
                </Col>
                <Col md={4} className="mb-3 text-center py-3">
                <Image src="/images/patrik3.jpeg" alt="Service 3" fluid />
                <h3>Services 3</h3>
                <p>Description of Services 3</p>
                </Col>
            </Row>
        </Container>
    )
}
export default ServiceSection;