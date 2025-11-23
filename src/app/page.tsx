"use client"
import React from "react";
import Navbar from "../components/navbar";
import Hero from "../components/herosection";
import { Container } from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Image from "next/image";
import WorkSection from "@/components/worksection";
import ServiceSection from "@/components/servicesection";
import ContactSection from "@/components/contactsection";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <Container className="my-5">
        <Row className="my-4">
          <Col md={6} className="align-self-center mb-3">
            <h2>About Us</h2>
            <h6>What We Do?</h6>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Itaque perferendis nesciunt eos quibusdam beatae. 
              Illo, consequuntur hic distinctio obcaecati omnis fugiat ad eius et incidunt.
            </p>
            <Button variant="info">Learn More</Button>
          </Col>
          <Col md={6}>
            <p>
              <Image src="/images/patrik.jpg" alt="About Us" width={500} height={500}>
              </Image>
            </p>
          </Col>
        </Row>
      </Container>

      <WorkSection />
      <ServiceSection />
      <section id="contact">
        <ContactSection />
      </section>
      <Footer />
    </div>
  );
}