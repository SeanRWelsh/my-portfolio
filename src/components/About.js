import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function About({ darkMode }) {
  return (
    <section
	  id="about"
	  className={`d-flex align-items-center vh-100 ${
		  darkMode ? "bg-dark text-light" : "bg-light text-dark"
	  }`}
>
      <Container>
        <h2 className="mb-4 text-center">About Me</h2>
        <Row>
          <Col md={6}>
            <p>
	        Master’s-level Computer Science student specializing in software engineering and cybersecurity.
            </p>
          </Col>
          <Col md={6}>
            <p>
	      I build practical, secure applications — from low-level C systems to full-stack React web apps. Always bridging theory with real-world impact.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
