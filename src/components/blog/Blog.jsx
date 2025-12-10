import img1 from "../../assets/images/blog/blog-1.jpg";
import img2 from "../../assets/images/blog/blog-2.jpg";
import img3 from "../../assets/images/blog/blog-3.jpg";
import img4 from "../../assets/images/blog/blog-4.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import MonoBlog from "./MonoBlog";
import "swiper/css";
import "swiper/css/pagination";
import "./blog.css";

// Breakpoints for swiperJS
const custom_breakpoints = {
  640: {
    slidesPerView: 2,
    spaceBetween: 15,
  },
  768: {
    slidesPerView: 3,
    spaceBetween: 15,
  },
  1220: {
    slidesPerView: 4,
    spaceBetween: 24,
  },
};

const blogData = [
  {
    id: 1,
    image: img1,
    date: "10 Jan, 2025",
    comments: 18,
    title: "Building Scalable Full-Stack Apps with Next.js & Node.js",
    link: "#!",
  },
  {
    id: 2,
    image: img2,
    date: "05 Dec, 2024",
    comments: 12,
    title: "Mastering API Design: REST vs GraphQL vs gRPC",
    link: "#!",
  },
  {
    id: 3,
    image: img3,
    date: "18 Nov, 2024",
    comments: 21,
    title: "How to Structure a Clean & Maintainable Backend Architecture",
    link: "#!",
  },
  {
    id: 4,
    image: img4,
    date: "02 Oct, 2024",
    comments: 14,
    title: "Deploying Modern Web Applications with Docker & CI/CD",
    link: "#!",
  },
  {
    id: 5,
    image: img2,
    date: "22 Sep, 2024",
    comments: 19,
    title: "Top Practices for Securing Your Web Applications",
    link: "#!",
  },
  {
    id: 6,
    image: img1,
    date: "10 Aug, 2024",
    comments: 25,
    title: "Improving Performance in React & Next.js Applications",
    link: "#!",
  },
];

const Blog = () => {
  return (
    <div className="content py-25 px-2 relative" id="blog">
      <div className="max-w-135 text-center mx-auto pb-17.5">
        <p className="section-title pb-6">Blog</p>
        <p className="text-xs xs:text-[16px] md:text-lg text-gray-400">
          Discover articles where I share insights on full-stack development,
          backend engineering, DevOps, and modern web technologies.
        </p>
      </div>

      <Swiper
        grabCursor={true}
        breakpoints={custom_breakpoints}
        pagination={{ clickable: true }}
        modules={[Pagination]}
      >
        {blogData?.map((data, index) => (
          <SwiperSlide
            key={index}
            className="mb-10"
            style={{ backgroundColor: "rgba(0,0,0,0)" }}
          >
            <MonoBlog data={data} key={index} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Blog;
