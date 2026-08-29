import React, { useEffect, useState } from "react";
import "../../assets/styles/WebinarLanding.css";
import { useNavigate, useParams } from "react-router-dom";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";

// Define API base URLs
// const API_BASE_URL = "http://localhost:8000/api";
// const API_BASE_URL_IMAGE = "http://localhost:8000";
// const API_BASE_URL = "https://devapi.ariseforyou.com/portal";
// const API_BASE_URL_IMAGE = "https://devapi.ariseforyou.com";

//production

const API_BASE_URL = "https://prodapi.ariseforyou.com/portal";
const API_BASE_URL_IMAGE = "https://prodapi.ariseforyou.com";
const BlogsDetailsPage = () => {
  const { id } = useParams();
  const [webinar, setWebinar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWebinar = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/blogs/${id}`);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        const data = await res.json();
        if (data.success) setWebinar(data.result);
        else setError(data.message || "Failed to load blog data.");
      } catch (err) {
        console.error("Error fetching blog details:", err);
        setError(`Something went wrong while fetching blog: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchWebinar();
  }, [id]);

  if (loading) return <p className="nwl-loading font-bold">Loading blog details...</p>;
  if (error) return <p className="nwl-error">Error: {error}</p>;
  if (!webinar) return <p className="nwl-empty font-bold">No blog data found.</p>;

  // --- Tags ---
  const webinarTags =
    typeof webinar.tags === "string"
      ? webinar.tags.split("\r\n").filter((tag) => tag.trim() !== "")
      : Array.isArray(webinar.tags)
      ? webinar.tags.filter((tag) => tag.trim() !== "")
      : [];

  // --- Content Processing ---
  let blogContentHTML = "<p>No content available.</p>";

  if (webinar.content) {
    try {
      const rawContent = JSON.parse(webinar.content);
      const contentState = convertFromRaw(rawContent);
      blogContentHTML = contentState.hasText() ? stateToHTML(contentState) : `<p>${webinar.content}</p>`;
    } catch (e) {
      console.warn("webinar.content is not valid Draft.js JSON. Treating as plain text.", e);
      blogContentHTML = `<p>${webinar.content}</p>`;
    }

    // --- FIX: Replace blob URLs with server image URL ---
    blogContentHTML = blogContentHTML.replace(
      /src="blob:[^"]+"/g,
      webinar.cover_image
        ? `src="${API_BASE_URL_IMAGE}/uploads/${webinar.cover_image}"`
        : 'src=""'
    );
  }

  // --- Format Date ---
  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "Invalid Date";

      const dayMonth = date.toLocaleDateString("en-IN", { day: "2-digit", month: "long" });
      const year = date.toLocaleDateString("en-IN", { year: "numeric" });
      const time = date
        .toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })
        .toUpperCase();
      return `${dayMonth}, ${year} | ${time}`;
    } catch (e) {
      console.error("Error formatting date:", e);
      return "N/A";
    }
  };

  return (
    <div className="nwl-webinar-page">
      {/* Hero Section */}
      <section className="nwl-hero">
        <div className="nwl-hero-text font-bold">
          <h1>
            <span>{webinar.title || "Untitled Blog"}</span>
          </h1>
        </div>
        <div className="nwl-hero-image">
          {webinar.cover_image ? (
            <img
              src={`${API_BASE_URL_IMAGE}/uploads/${webinar.cover_image}`}
              alt={webinar.title || "Blog Banner"}
            />
          ) : (
            <div className="nwl-no-image">No Cover Image Available</div>
          )}
        </div>
      </section>

      {/* Content Section */}
      <section className="nwl-content">
        <div className="nwl-webinar-details font-regular">
          {/* Tags */}
          {webinarTags.length > 0 && (
            <div className="nwl-tags">
              {webinarTags.map((tag, idx) => (
                <span key={idx} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Blog Content */}
          <div
            className="nwl-blog-content"
            dangerouslySetInnerHTML={{ __html: blogContentHTML }}
          ></div>

          {/* Meta Info */}
          <div className="nwl-webinar-meta font-regular">
            <p className="font-regular dateandtime">{formatDateTime(webinar.created_at)}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogsDetailsPage;