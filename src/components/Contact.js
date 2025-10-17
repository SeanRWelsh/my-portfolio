import React from "react";
import { Container, Form, Button } from "react-bootstrap";

function Contact({darkMode}) {
  return (
    <section
	  id="contact"
	  className={`d-flex align-items-center vh-100 ${
		  darkMode ? "bg-dark text-light" : "bg-light text-dark"
	  }`}
>
      <Container>
        <h2 className="mb-4 text-center">Contact Me</h2>
        <Form>
          <Form.Group className="mb-3" controlId="formName">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" placeholder="Enter your name" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" placeholder="Enter your email" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formMessage">
            <Form.Label>Message</Form.Label>
            <Form.Control as="textarea" rows={3} placeholder="Your message" />
          </Form.Group>
          <Button variant="primary" type="submit">Send</Button>
        </Form>
      </Container>
    </section>
  );
}

export default Contact;
