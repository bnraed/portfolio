import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/card-1.png";
import card2 from "../../assets/images/portfolio-images/card-2.png";
import card3 from "../../assets/images/portfolio-images/card-3.png";
import card4 from "../../assets/images/portfolio-images/card-4.png";
import card5 from "../../assets/images/portfolio-images/card-5.png";
import card6 from "../../assets/images/portfolio-images/card-6.png";

const projectData = [
  {
    id: 1,
    image: card1,
    category: "FULL-STACK DEVELOPMENT",
    title: "WhatsApp Bulk Messaging Platform",
    description:
      "A web-based SaaS platform built with Next.js, Node.js, and MongoDB allowing businesses to send automated WhatsApp messages at scale with contact management and real-time status tracking.",
    link: "#!",
  },
  {
    id: 2,
    image: card2,
    category: "BACKEND DEVELOPMENT",
    title: "E-Commerce Platform (Angular / Node.js)",
    description:
      "Full-stack online store featuring product management, authentication, orders, and JWT-secured APIs using Angular, Express.js, and MongoDB.",
    link: "#!",
  },
  {
    id: 3,
    image: card3,
    category: "FULL-STACK SaaS APP",
    title: "Waialys Blogging Platform (React / NestJS)",
    description:
      "A complete blogging system with admin dashboard, article creation, authentication, and PostgreSQL database. Built with React.js, NestJS, and modular architecture.",
    link: "#!",
  },
  {
    id: 4,
    image: card4,
    category: "COMPUTER VISION",
    title: "Hand Tracking & Gesture Recognition",
    description:
      "Real-time hand pose detection using MediaPipe and OpenCV, enabling gesture-based interaction for computer vision applications.",
    link: "#!",
  },
  {
    id: 5,
    image: card5,
    category: "JAVA DEVELOPMENT",
    title: "Java Store Management System",
    description:
      "An object-oriented Java desktop application to manage products, sales, and customers with CRUD features and intuitive navigation.",
    link: "#!",
  },
  {
    id: 6,
    image: card6,
    category: "FULL-STACK WEB APP",
    title: "LifeCare Medical Management",
    description:
      "Web application for appointments, patient records, and admin dashboard with secure authentication. Built using modern web technologies.",
    link: "#!",
  },
];

const Portfolio = () => {
  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title ">Portfolio</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            Here is a selection of real projects I developed, showcasing my
            full-stack, backend, and software engineering expertise across
            modern web technologies.
          </p>
        </div>
      </div>

      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">
          {projectData.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>

      <div className="text-center">
        <a
          href="#!"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          More Projects
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
