import Roles from "./Roles";

const rolesData = [
  {
    id: 1,
    title: "Full-Stack Development",
    description:
      "I build scalable and modern web applications using technologies such as React.js, Next.js, Node.js, NestJS, Java, and Python. I focus on clean architecture, performance, and maintainability.",
  },
  {
    id: 2,
    title: "Backend & API Design",
    description:
      "I develop secure and efficient REST and GraphQL APIs, integrate databases like MySQL, PostgreSQL, and MongoDB, and implement authentication, authorization, and microservices architecture.",
  },
  {
    id: 3,
    title: "DevOps & Software Engineering",
    description:
      "I apply software engineering principles, version control, CI/CD, Docker, and testing practices to deliver reliable, production-ready applications with optimized workflows.",
  },
];

const Profession = () => {
  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">What I do?</p>

        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            I specialize in full-stack development, backend engineering, and DevOps
            practices. My work focuses on building reliable, high-performance
            applications using modern technologies and clean software architecture.
          </p>

          <p className="text-xs sm:text-lg font-normal text-gray-400">
            My approach combines technical expertise and problem-solving to deliver
            scalable, secure, and user-centric solutions. I enjoy working on real-world
            projects that integrate frontend, backend, and cloud-ready environments.
          </p>
        </div>

        <a
          href="#!"
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          Contact Me
        </a>
      </div>

      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
