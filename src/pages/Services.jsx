import "./Services.css";

function Services() {
  const services = [
    {
      title: "Frontend Development",
      desc: "Modern React, Vue and Angular UI development.",
    },
    {
      title: "Backend Development",
      desc: "Node.js, Java, Python backend services.",
    },
    {
      title: "Full Stack Development",
      desc: "Complete web application development.",
    },
    {
      title: "Mobile App Development",
      desc: "Android and iOS application development.",
    },
    {
      title: "UI/UX Design",
      desc: "Professional interface and user experience design.",
    },
    {
      title: "API Development",
      desc: "REST API and microservice architecture.",
    },
    { title: "Database Design", desc: "SQL and NoSQL database solutions." },
    {
      title: "DevOps Services",
      desc: "CI/CD pipelines and deployment automation.",
    },
    {
      title: "Cloud Deployment",
      desc: "AWS, Azure and cloud hosting services.",
    },
    { title: "Bug Fixing", desc: "Debugging and performance optimization." },
    { title: "Code Review", desc: "Improve code quality and structure." },
    { title: "Website Redesign", desc: "Modernize your existing website." },
    {
      title: "E-commerce Development",
      desc: "Online store development solutions.",
    },
    { title: "CMS Development", desc: "WordPress and custom CMS systems." },
    { title: "Testing Services", desc: "Unit testing and automation testing." },
    { title: "Security Audit", desc: "Application security analysis." },
    { title: "AI Integration", desc: "AI and chatbot integration services." },
    {
      title: "Data Analytics",
      desc: "Data visualization and reporting tools.",
    },
    { title: "SEO Optimization", desc: "Improve website visibility." },
    { title: "Maintenance Support", desc: "Ongoing project maintenance." },
    {
      title: "Technical Consulting",
      desc: "Architecture and planning support.",
    },
    {
      title: "Performance Optimization",
      desc: "Speed and scalability improvements.",
    },
  ];

  return (
    <div className="services-page">
      <h1>Our Services</h1>
      <p className="services-subtitle">
        We provide complete developer solutions for modern projects.
      </p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
