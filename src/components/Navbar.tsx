'use client';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Navbar, Nav, Container } from 'react-bootstrap';
import Image from 'next/image';


export default function PortfolioNavbar() {
    return (
        <Navbar variant="dark" expand="lg ,sm" fixed="top" style={{ backgroundColor: "#567084ff" }}>
            <Container>
                <Link className='text-light fs-4 text-decoration-none' href="#home">
                    <Image
                        src="/image1.jpg"
                        alt="Nandini profile photo"
                        width={50}
                        height={50}
                        className="rounded-circle mr-3"
                    />
                    Nandini Puchakatla</Link>
                <Navbar.Toggle />
                <Navbar.Collapse>
                    <Nav className="ms-auto px-2">
                        <Nav.Link className='me-3' href="#about">About</Nav.Link>
                        <Nav.Link className='me-3' href='#skills'>Skills</Nav.Link>
                        <Nav.Link className='me-3' href="#projects">Projects</Nav.Link>
                        <Nav.Link href="#contact">Contact</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
