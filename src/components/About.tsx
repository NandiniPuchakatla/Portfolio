import { Container } from 'react-bootstrap';

export default function About() {
    return (
        <section id="about" className="p-5  w-90 h-100  ms-5 me-5 " style={{ backgroundColor: "#A4CCD9", minHeight: "60vh", }}>
            <Container >
                <h2 className='text-dark text-center mb-4'>About Me</h2>
                <p >
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Neque beatae ipsam et itaque exercitationem, magnam tempore eveniet saepe distinctio, eligendi porro in dignissimos facere omnis aliquid laboriosam impedit cupiditate praesentium!
                    Officiis cum soluta ea illum sunt asperiores tempore eos cumque est totam pariatur animi architecto ratione sit enim eius, rerum minus laborum. Ullam dolor impedit accusamus pariatur nulla eum minus!
                    Et eveniet nobis doloribus fugit quisquam quo ipsa nesciunt corporis nostrum harum beatae blanditiis consequuntur est nisi consequatur, voluptatibus illum? Delectus laborum amet dolorum odit, asperiores rem eos possimus nesciunt!
                </p>
            </Container>
        </section>
    );
}
