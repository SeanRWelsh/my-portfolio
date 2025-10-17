import React from "react";
import { Container, Button } from "react-bootstrap";

function Hero({darkMode}) {
  return (
	  <section
	    id="hero"
	    className={`d-flex align-items-center vh-100 ${
		    darkMode ? "bg-dark text-light" : "bg-light text-dark"
	    }`}
>
  <Container className="text-center">
    <h1 className="display-4">Hi, I'm Sean Welsh</h1>
    <p className="lead">
      Software Developer | Cybersecurity Enthusiast | React & Bootstrap Fan
    </p>
  </Container>
</section>
  );
}

export default Hero;
