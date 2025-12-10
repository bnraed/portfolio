import person from "../../assets/images/person.png";
import "./introduction.css";
import InformationSummary from "./InformationSummary";

// Information summary data
const informationSummaryData = [
  {
    id: 1,
    title: "Experience",
    description: "3+ Y.",
  },
  {
    id: 2,
    title: "Projects Completed",
    description: "12+",
  },
  {
    id: 3,
    title: "Technologies",
    description: "15+",
  },
];

const Introduction = () => {
  return (
    <div
      className="flex max-lg:flex-col-reverse sm:justify-between pt-10 lg:pt-31.5 lg:mb-27.5 max-xl:gap-2 p-2 max-xxl:px-4"
      id="introduction"
    >
      <div className="w-full flex flex-col justify-between max-lg:text-center">
        <div className="pt-13 me-31.5 w-full lg:w-auto transition-all duration-500">

          {/* NAME + TITLE */}
          <p className="text-3xl xxs:text-4xl sm:max-xl:text-5xl xl:text-6xl font-semibold w-full">
            Hello, I’m
            <span className="text-nowrap shrink-0 inline-block w-full">
              Raed Ben Nasr
            </span>
          </p>

          {/* INTRO TEXT */}
          <p className="text-xs xxs:text-lg lg:text-[18px] my-6">
            I'm a <span className="bg-highlight">Full-Stack Developer</span> and{" "}
            <span className="bg-highlight">Software Engineering Student</span>{" "}
            based in Sousse, Tunisia. I design and build modern, scalable, and
            user-focused web applications using technologies like React.js,
            Next.js, Node.js, NestJS, Java, and Python.
          </p>

          <p className="text-xs xxs:text-lg lg:text-[18px] my-6">
            My work combines clean architecture, backend engineering, and
            DevOps practices to deliver reliable, high-performance solutions.
          </p>

          {/* CONTACT BUTTON */}
          <p className="text-center lg:text-start">
            <a
              className="btn-primary btn btn-xs xxs:btn-lg text-white"
              href="mailto:bnraed1@gmail.com"
            >
              Contact Me
            </a>
          </p>
        </div>

        {/* SUMMARY BOXES */}
        <div className="mx-auto lg:mx-0 relative">
          <div className="grid max-xxs:grid-flow-col grid-cols-3 w-fit mt-10 gap-1">
            {informationSummaryData.map((item) => (
              <InformationSummary key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* PROFILE IMAGE */}
      <div
        className={`max-w-134 w-full h-full max-lg:mx-auto aspect-[536/636] relative`}
      >
        <img
          className={`shadow-2xl shadow-gray-200 w-full h-full absolute bottom-0 object-cover bg-white rounded-3xl`}
          src={person}
          alt="person"
        />
      </div>
    </div>
  );
};

export default Introduction;
