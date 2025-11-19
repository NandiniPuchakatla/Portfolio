import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const skills = [
    { name: "React", image: "/react.png" },
    { name: "HTML", image: "/html.png" },
    { name: "CSS", image: "/css.png" },
    { name: "Next.js", image: "/next.png" },
    { name: "Bootstrap", image: "/bootstrap.png" },
    { name: "JavaScript", image: "/js.png" },
    { name: "MongoDB", image: "/mongodb.png" },
    { name: "Node.js", image: "/node.png" },
];

export default function Skills() {
    return (
        <section id="skills" style={{ marginTop: "120px", minHeight: "70vh" }}>
            <Container>
                <h2 className="text-center mb-3">My Skills</h2>
                <p className="text-center mb-5" style={{ marginInline: "100px" }}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Est iusto eum facilis libero sapiente placeat dolores harum, quas tenetur, animi molestiae, impedit voluptates ratione reiciendis. Quo ex voluptates sit ea!</p>

                {/* Skills Grid */}
                <Row className="justify-content-center text-center g-3">
                    {skills.map((skill, idx) => (
                        <Col key={idx} xs={6} sm={4} md={6} lg={3}>
                            <div className="d-flex flex-column align-items-center">
                                <img
                                    src={skill.image}
                                    alt={skill.name}
                                    className="img-fluid mb-2"
                                    style={{
                                        width: "30px",
                                        height: "30px",
                                        objectFit: "contain",
                                    }}
                                />
                                <span style={{ fontWeight: 500 }}>{skill.name}</span>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};


