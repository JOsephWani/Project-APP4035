import Card from "./Cards";
import webimage from "../assets/webimage.jpg";
import datastructures from "../assets/Datastructures.jpg";
import programming from "../assets/programming.jpg";
import "./Services.css";

const services = [
  {
    image: webimage,
    title: "Web Development",
    description: "Build modern, responsive websites and web apps with practical, project-based learning.",
  },
  {
    image: datastructures,
    title: "Data Structures",
    description: "Strengthen problem-solving skills by learning how to organize and work with data efficiently.",
  },
  {
    image: programming,
    title: "Programming Fundamentals",
    description: "Get comfortable with core programming concepts that apply across languages and tools.",
  },
];

export default function Services() {
  return (
    <section className="services-page">
      <div className="services-header">
        <p className="services-eyebrow">What we offer</p>
        <h1>Services</h1>
        <p className="services-intro">
          Practical learning tracks designed to help students build confidence and real technical skills.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <Card
            key={service.title}
            image={service.image}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}
