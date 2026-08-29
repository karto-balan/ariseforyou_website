import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../assets/styles/StayTuned.css";
import { useNavigate } from "react-router-dom";

const StayTuned = () => {
  const [activeTab, setActiveTab] = useState("webinars");
  const [webinars, setWebinars] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleWebinarCount, setVisibleWebinarCount] = useState(3);
  const [visibleBlogCount, setVisibleBlogCount] = useState(3);
  const navigate = useNavigate();

  const handleReadMore = (id, type) => {
    if (type === "webinar") {
      navigate(`/webinar-details/${id}`);
    } else {
      navigate(`/blog-details/${id}`);
    }
  };

  const handleViewMore = () => {
    if (activeTab === "webinars") {
      setVisibleWebinarCount((prevCount) => prevCount + 3);
    } else {
      setVisibleBlogCount((prevCount) => prevCount + 3);
    }
  };

  // Fetch webinars
  useEffect(() => {
    const fetchWebinars = async () => {
      try {
        const res = await axios.get(
          // "https://devapi.ariseforyou.com/portal/webinars"
          "https://prodapi.ariseforyou.com/portal/webinars"
        );
        if (res.data.success && Array.isArray(res.data.result)) {
          const mappedWebinars = res.data.result
            .filter((item) => item.status === "published")
            .map((item) => {
              const d = new Date(item.date);
              const dayMonth = d.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
              });
              const year = d.getFullYear();

              const [hours, minutes] = item.time.split(":");
              const timeDate = new Date();
              timeDate.setHours(parseInt(hours, 10));
              timeDate.setMinutes(parseInt(minutes, 10));
              const formattedTime = timeDate
                .toLocaleTimeString("en-IN", {
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })
                .toUpperCase();

              return {
                id: item.id,
                title: item.webinar_name,
                description: item.description,
                moderator: item.speakers?.[0]?.moderator || "N/A",
                speakers: item.speakers?.map((s) => s.name).join(", ") || "N/A",
                date: `${dayMonth}, ${year}`,
                time: formattedTime,
                link: item.link,
              };
            });
          setWebinars(mappedWebinars);
        }
      } catch (err) {
        console.error("Error fetching webinars:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWebinars();
  }, []);

  // Fetch blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(
          // "https://devapi.ariseforyou.com/portal/blogs"
          "https://prodapi.ariseforyou.com/portal/blogs"
        );
        if (res.data.success && Array.isArray(res.data.result)) {
          const mappedBlogs = res.data.result
            .filter((item) => item.status === "published")
            .map((item) => {
              let description = "No description";

              if (item.content) {
                try {
                  const parsed = JSON.parse(item.content);
                  description =
                    parsed.blocks?.[0]?.text?.trim() || "No description";
                } catch (e) {
                  console.warn("Invalid blog content JSON:", item.content);
                  description = item.content;
                }
              }

              const d = new Date(item.created_at);
              const dayMonth = d.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
              });
              const year = d.getFullYear();
              const formattedDate = `${dayMonth}, ${year}`;

              const formattedTime = d
                .toLocaleTimeString("en-IN", {
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })
                .toUpperCase();

              return {
                id: item.id,
                title: item.title,
                description,
                date: formattedDate,
                time: formattedTime,
                coverImage: item.cover_image,
                link: item.link,
              };
            });
          setBlogs(mappedBlogs);
        }
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
    };

    fetchBlogs();
  }, []);

  useEffect(() => {
    setVisibleWebinarCount(3);
    setVisibleBlogCount(3);
  }, [activeTab]);

  const webinarsToShow = webinars.slice(0, visibleWebinarCount);
  const blogsToShow = blogs.slice(0, visibleBlogCount);

  const getDayWithSuffix = (day) => {
    if (day > 3 && day < 21) return `${day}th`;
    switch (day % 10) {
      case 1:
        return `${day}st`;
      case 2:
        return `${day}nd`;
      case 3:
        return `${day}rd`;
      default:
        return `${day}th`;
    }
  };

  const formatDate = (dateString) => {
    const dateObj = new Date(dateString);
    const day = getDayWithSuffix(dateObj.getDate());
    const month = dateObj.toLocaleString("en-IN", { month: "long" });
    const year = dateObj.getFullYear();
    return `${day} ${month}, ${year}`;
  };

  return (
    <section className="st-section">
      <div className="st-container">
        <header className="st-header">
          <h2 className="st-title font-bold">Stay Tuned</h2>
          <div className="esb-help-separator"></div>
          <p className="st-description font-bold">
            We will have additional resources constantly updated on this page, so
            make sure to check back on a regular basis. There will be blog posts
            on multiple themes, with more details on the program, and live
            webinars with industry experts, founders and policy experts on
            various topics. The recordings of these webinars will also be made
            available at a later date on our YouTube Channel.
          </p>
          <p className="st-journey-text font-bold">
            Get a real-time look at what the Entrepreneurship journey has in
            store for you.
          </p>
        </header>

        <main className="st-main-content font-bold">
          <aside className="st-tabs-nav">
            <button
              className={activeTab === "webinars" ? "active" : ""}
              onClick={() => setActiveTab("webinars")}
            >
              Webinars
            </button>
            <button
              className={activeTab === "blogs" ? "active" : ""}
              onClick={() => setActiveTab("blogs")}
            >
              Blogs
            </button>
          </aside>

          <div className="st-content-display font-bold">
            {/* Webinars */}
            {/* Webinars */}
            {activeTab === "webinars" && (
              <>
                {loading ? (
                  <p>Loading webinars...</p>
                ) : webinarsToShow.length > 0 ? (
                  <div className="st-webinar-list">
                    {webinarsToShow.map((webinar) => (
                      <div
                        key={webinar.id}
                        className="st-webinar-card"
                        style={{ cursor: "pointer" }}
                         onClick={() => handleReadMore(webinar.id, "webinar")}
                      >
                        <div className="st-card-header">
                          <h3 className="st-card-title">{webinar.title}</h3>
                          <span className="st-card-date">
                            {formatDate(webinar.date)} | {webinar.time}
                          </span>
                        </div>

                        <div className="st-card-description font-regular">
                          <div
                            dangerouslySetInnerHTML={{
                              __html:
                                webinar.description.length > 250
                                  ? webinar.description.substring(0, 250)
                                  : webinar.description,
                            }}
                          />
                          {/* Read More should always be at the end */}
                          <span
                            className="st-read-more-link"
                            style={{ cursor: "pointer", color: "#1d73c9" }}
                            onClick={() => handleReadMore(webinar.id, "webinar")}
                          >
                            ... Read More
                          </span>
                        </div>

                        <div className="st-card-footer">
                          <div className="st-card-meta font-bold">
                            <div>
                              <strong className="st-moderator-label">Moderator</strong>{" "}
                              {webinar.moderator}
                            </div>
                            <div>
                              <strong className="st-moderator-label">Speakers</strong>{" "}
                              {webinar.speakers}
                            </div>
                          </div>
                          <button
                            className="st-register-btn font-bold"
                            onClick={() => window.open(webinar.link, "_blank")}
                          >
                            Register Here
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="st-webinar-list">
                    <div className="st-webinar-card no-data-card">
                      <div className="st-card-header">
                        <h3 className="st-card-title">No Webinar Available</h3>
                      </div>
                      <p className="st-card-description font-regular">
                        Currently, there are no Webinar published. Please check back later for
                        updates and new posts.
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeTab === "blogs" && (
              <>
                {blogsToShow.length > 0 ? (
                  <div className="st-webinar-list">
                    {blogsToShow.map((blog) => (
                      <div
                        key={blog.id}
                        className="st-webinar-card"
                        style={{ cursor: "pointer" }}
                           onClick={() => handleReadMore(blog.id, "blog")}
                      >
                        <div className="st-card-header">
                          <h3 className="st-card-title">{blog.title}</h3>
                          <span className="st-card-date">
                            {formatDate(blog.date)} | {blog.time}
                          </span>
                        </div>

                        <div className="st-card-description font-regular">
                          <div
                            dangerouslySetInnerHTML={{
                              __html:
                                blog.description.length > 250
                                  ? blog.description.substring(0, 250)
                                  : blog.description,
                            }}
                          />
                          {/* Read More at the end */}
                          <span
                            className="st-read-more-link"
                            style={{ cursor: "pointer", color: "#1d73c9" }}
                            onClick={() => handleReadMore(blog.id, "blog")}
                          >
                            ... Read More
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="st-webinar-list">
                    <div className="st-webinar-card no-data-card">
                      <div className="st-card-header">
                        <h3 className="st-card-title">No Blogs Available</h3>
                      </div>
                      <p className="st-card-description font-regular">
                        Currently, there are no blogs published. Please check back later for
                        updates and new posts.
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

          </div>
        </main>

        <div className="st-view-more-container">
          {activeTab === "webinars" &&
            webinars.length > visibleWebinarCount && (
              <button
                className="st-view-more-btn font-bold"
                onClick={handleViewMore}
              >
                View more
              </button>
            )}
          {activeTab === "blogs" && blogs.length > visibleBlogCount && (
            <button
              className="st-view-more-btn font-bold"
              onClick={handleViewMore}
            >
              View more
            </button>
          )}
        </div>

        <footer className="st-footer">
          <h3 className="st-footer-title font-bold">
            Don't miss out. Stay informed, stay inspired.
          </h3>
          <p className="st-footer-text font-regular">
            You can save your spot at each webinar by following us on LinkedIn and social media, where we will be
            publishing the details of each event. You can also find details of upcoming blog posts on all our pages.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default StayTuned;
