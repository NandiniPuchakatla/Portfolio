import { Container, Form, Button } from 'react-bootstrap';

export default function Contact() {
    return (
        <section className=" text-dark  d-flex justify-content-center align-items-center " style={{
            minHeight: "100vh",
            backgroundColor: "#EBFFD8",
            paddingTop: "80px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            marginTop: "0"
        }}>
            <Container id="contact">
                <h2 className="mb-4 text-center">Contact Me</h2>
                <Form style={{ margin: "0 auto", maxWidth: "600px" }}>
                    <Form.Label htmlFor="formName">Name</Form.Label>
                    <Form.Control id="formName" type="text" placeholder="Enter your name" className="mb-3" />

                    <Form.Label htmlFor="formEmail">Email</Form.Label>
                    <Form.Control id="formEmail" type="email" placeholder="Enter your email" className="mb-3" />

                    <Form.Label htmlFor="formMessage">Message</Form.Label>
                    <Form.Control id="formMessage" as="textarea" rows={3} className="mb-3" />

                    <Button variant="warning" type="submit" className='mb-5'>Send Message</Button>

                </Form>
            </Container>
        </section >
    );
}
