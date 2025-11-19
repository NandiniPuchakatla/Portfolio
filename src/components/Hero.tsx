import { Container, Button } from 'react-bootstrap';
import Image from 'next/image';

export default function Hero() {
    return (
        <section id="home" className=" text-black text-center " style={{ minHeight: "100vh", paddingTop: "90px", }}>
            <Container className='mt-5 align-items-center '>
                <Image
                    src="/image1.jpg"
                    alt="Nandini profile photo"
                    width={150}
                    height={150}
                    className="rounded-circle mb-3"
                />
                <h1 >Hello, I'm <span style={{ color: "#D92C54" }}>Nandini</span> </h1>
                <p className=" mb-4">Frontend Developer | MERN Stack </p>
                <Button variant="outline-light" href="#projects">View My Work</Button>
            </Container>
        </section>
    );
}
