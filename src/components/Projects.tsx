import { Card, CardBody, CardText, CardTitle, Col, Container, Row } from "react-bootstrap"

interface Project {
    title: string,
    description: string
    image: string

}

const projects: Project[] = [
    { title: 'Quiz App', description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita omnis ex ut recusandae rerum repudiandae iste laborum eveniet quaerat inventore illo voluptas, ipsum pariatur voluptatum, consequatur necessitatibus, odio ullam ratione.", image: "/quiz.png" },
    { title: 'Notes App', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita omnis ex ut recusandae rerum repudiandae iste laborum eveniet quaerat inventore illo voluptas, ipsum pariatur voluptatum, consequatur necessitatibus, odio ullam ratione.', image: "/notes.png" },
    { title: 'Healthcure', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita omnis ex ut recusandae rerum repudiandae iste laborum eveniet quaerat inventore illo voluptas, ipsum pariatur voluptatum, consequatur necessitatibus, odio ullam ratione.', image: "/healthcure.png" },
]

export default function Projects() {
    return (
        <>
            <section style={{ marginTop: "20px ", minHeight: "100vh", }}>
                <Container id="projects" className="mb-5">
                    <h2 className="mb-3 text-dark pt-4 text-center">Projects</h2>
                    <h6 className="text-center mb-5">Here you will find some of the projects created by me.</h6>

                    <div>
                        {projects.map((project, idx) => (

                            <Card key={idx} className="p-3 mb-3 w-85 h-100" style={{ backgroundColor: "#C4E1E6", marginLeft: "50px", marginRight: "50px" }}>
                                <Row >
                                    <Col xs={12} md={6}>
                                        <img
                                            src={project.image}
                                            alt={`${project.title} image`}
                                            className="card-img-top w-85 h-75"
                                            style={{ width: "80%", height: "200px", objectFit: "cover", borderRadius: "5px" }}

                                        />
                                    </Col>
                                    <Col>
                                        <CardBody>
                                            <CardTitle >{project.title}</CardTitle>
                                            <CardText>{project.description}</CardText>
                                        </CardBody>
                                    </Col>
                                </Row>
                            </Card>
                        ))}
                    </div>
                </Container>
            </section>
        </>
    )
}