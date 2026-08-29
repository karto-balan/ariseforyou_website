import React from "react";
import "../../assets/styles/NeBlogsHeroBanner.css";
import heroImage from "../../assets/images/Hero section banner.png";

const NewBlogHeroBanner = () => {
  return (
    <section className="blog-hero-container">
      {/* Content Wrapper */}
      <div className="blog-content-wrapper">
        <div className="blog-hero-content">
          <h2 className="font-bold">
            Additional Resources –{" "}
            <span className="blog-hero-highlight font-bold">Webinars & Blogs</span>
          </h2>
          <h3 className="blog-hero-subtitle font-regular">
            Exploring Entrepreneurship & the ESB Course
          </h3>
          <p className="blog-hero-description font-medium">
            We’re launching a series of webinars and blog posts covering a wide range of topics
            around Entrepreneurship & Small Business (ESB) Course Modules – and its critical role
            in empowering India’s next generation of founders.
          </p>
        </div>
      </div>

      {/* Image Wrapper */}
      <div className="blog-image-wrapper">
        <img src={heroImage} alt="Hero Banner" className="blog-hero-background" />
      </div>
    </section>
  );
};

export default NewBlogHeroBanner;
