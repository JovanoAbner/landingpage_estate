"use client"
import Carousel from "react-bootstrap/Carousel";

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title:"First slide label",
            subtitle: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, minima.",
            imageUrl:"/images/patrik.jpeg",
        },
        {
            title:"Second slide label",
            subtitle: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, minima.",
            imageUrl:"/images/patrik2.jpeg",
        },
        {
            title:"Third slide label",
            subtitle: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, minima.",
            imageUrl:"/images/patrik3.jpeg",
        },       
    ]

    return (
        <Carousel fade interval={4000} data-bs-theme="dark">
            {slides.map((slide, index)=>(
                <Carousel.Item key={index}>
                    <div
                        style={{
                            backgroundImage: `url(${slide.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "60vh",
                        }}>
                    </div>
                    <Carousel.Caption>
                        <h1 className="display-4 fq-bold">{slide.title}</h1>
                        <p className="lead">{slide.subtitle}</p>
                    </Carousel.Caption>
                </Carousel.Item>
            ))}
        </Carousel>
    )
}

export default HeroSection;