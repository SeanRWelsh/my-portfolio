import React, { useEffect, useState } from 'react';
import { Card, Button, Row, Col, Spinner } from 'react-bootstrap';
import projectsData from '../data/projects.json';

const Projects = ({darkMode}) => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Simulate async load if you later fetch from API
    setProjects(projectsData);
  }, []);

  if (projects.length === 0) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="light" />
      </div>
    );
  }

  return (
    <section
	  id="projects"
	    className={`d-flex align-items-center vh-100 ${
		    darkMode ? "bg-dark text-light" : "bg-light text-dark"
	    }`}
>
      <div className="container">
        <h2 className="text-center mb-4">Projects</h2>
        <Row>
          {projects.map((project, index) => (
            <Col key={index} md={6} lg={4} className="mb-4">
              <Card className="bg-secondary text-light shadow-sm h-100">
                {project.image && (
                  <Card.Img
                    variant="top"
                    src={project.image}
                    alt={project.title}
                    style={{ height: '180px', objectFit: 'fill' }}
                  />
                )}
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  <div className="mb-2">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="badge bg-info me-2">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.github && (
                    <Button
                      variant="outline-light"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on GitHub
                    </Button>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
       </Row>
      </div>
    </section>
  );
};

export default Projects;
