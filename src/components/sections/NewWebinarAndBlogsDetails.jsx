// import React, { useEffect, useState } from "react";
// import "../../assets/styles/WebinarLanding.css";
// import { useNavigate, useParams } from "react-router-dom";

// // const API_BASE_URL = "http://localhost:8000";
// const API_BASE_URL = "https://devapi.ariseforyou.com/portal";
// const API_BASE_URL_IMAGE = "https://devapi.ariseforyou.com";

// //production

// // const API_BASE_URL = "https://prodapi.ariseforyou.com/portal";
// // const API_BASE_URL_IMAGE = "https://prodapi.ariseforyou.com";


// const NewWebinarAndBlogsLanding = () => {
//   const { id } = useParams();
//   const [webinar, setWebinar] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   useEffect(() => {
//     const fetchWebinar = async () => {
//       try {
//         const res = await fetch(`${API_BASE_URL}/webinars/${id}`);
//         const data = await res.json();
//         if (data.success) {
//           setWebinar(data.result);
//         } else {
//           setError("Failed to load webinar data.");
//         }
//       } catch (err) {
//         console.error("Error fetching webinar:", err);
//         setError("Something went wrong while fetching webinar.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchWebinar();
//   }, [id]);

//   if (loading) {
//     return <p className="nwl-loading font-bold">Loading webinar details...</p>;
//   }

//   if (error) {
//     return <p className="nwl-error">{error}</p>;
//   }

//   if (!webinar) {
//     return <p className="nwl-empty font-bold">No webinar data found.</p>;
//   }

//   // Function to format time with capitalized AM/PM
//   const formatTime = (timeString) => {
//     if (!timeString) return "";

//     try {
//       const [hoursStr, minutesStr] = timeString.split(":");
//       let hours = parseInt(hoursStr, 10);
//       const minutes = minutesStr.padStart(2, "0"); // ensure two digits
//       const ampm = hours >= 12 ? "PM" : "AM";

//       hours = hours % 12 || 12; // Convert 0 → 12, 13 → 1, etc.
//       return `${hours}:${minutes} ${ampm}`;
//     } catch (e) {
//       console.error("Error formatting time:", e);
//       return timeString;
//     }
//   };

//   // Function to add ordinal suffix (st, nd, rd, th)
//   // Function to add ordinal suffix (st, nd, rd, th)
//   const getDayWithSuffix = (day) => {
//     if (day > 3 && day < 21) return `${day}th`; // handles 11th, 12th, 13th
//     switch (day % 10) {
//       case 1: return `${day}st`;
//       case 2: return `${day}nd`;
//       case 3: return `${day}rd`;
//       default: return `${day}th`;
//     }
//   };

//   // Function to format date like "13th August, 2025"
//   const formatDate = (dateString) => {
//     const dateObj = new Date(dateString);
//     const day = getDayWithSuffix(dateObj.getDate());
//     const month = dateObj.toLocaleString("en-IN", { month: "long" });
//     const year = dateObj.getFullYear();
//     return `${day} ${month}, ${year}`;
//   };




//   return (
//     <div className="nwl-webinar-page">
//       {/* Hero Section */}
//       <section className="nwl-hero">
//         <div className="nwl-hero-text font-bold">
//           <h1>
//             <span>{webinar.webinar_name}</span>
//           </h1>
//         </div>
//         <div className="nwl-hero-image">
//           <img
//             src={`${API_BASE_URL_IMAGE}/uploads/${webinar.banner_image}`}
//             alt="Webinar Banner"
//           />
//         </div>
//       </section>

//       {/* Content Section */}
//       <section className="nwl-content">
//         {/* Past Webinars (static or later API) */}
//         {/* <div className="nwl-past-webinars font-bold">
//           <h3>Past Webinars</h3>
//           <div className="nwl-past-webinar-item font-regular">
//             <div className="nwl-thumb"></div>
//             <p>Lorem ipsum dolor sit amet, consectetur</p>
//           </div>
//           <div className="nwl-past-webinar-item font-regular">
//             <div className="nwl-thumb"></div>
//             <p>Lorem ipsum dolor sit amet, consectetur</p>
//           </div>
//           <div className="nwl-past-webinar-item font-regular">
//             <div className="nwl-thumb"></div>
//             <p>Lorem ipsum dolor sit amet, consectetur</p>
//           </div>
//         </div> */}

//         {/* Webinar Details */}
//         <div className="nwl-webinar-details font-regular">
//           <h4>{webinar.description.split("\r\n")[0]}</h4>
//           {webinar.description.split("\r\n").slice(1).map((para, idx) => (
//             <p key={idx}>{para}</p>
//           ))}

//           <div className="nwl-webinar-meta font-regular">
//             {webinar.speakers?.length > 0 && (
//               <>
//                 <p>
//                   <span>Moderator:</span> {webinar.speakers[0].moderator}
//                 </p>
//                 <p>
//                   <span>Speakers:</span>{" "}
//                   {webinar.speakers.map((s) => s.name).join(", ")}
//                 </p>
//               </>
//             )}
//             <p className="font-regular dateandtime">
//               {formatDate(webinar.date)} | {formatTime(webinar.time)}
//             </p>
//           </div>

//           <div className="nwl-webinar-actions">
//             <button
//               className="st-register-btn font-bold"
//               onClick={() => window.open(webinar.link, "_blank")}
//             >
//               Register Here
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default NewWebinarAndBlogsLanding;





import React, { useEffect, useState } from "react";
import "../../assets/styles/WebinarLanding.css";
import { useNavigate, useParams } from "react-router-dom";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";

// --- API Base URLs ---
// const API_BASE_URL = "https://devapi.ariseforyou.com/portal";
// const API_BASE_URL_IMAGE = "https://devapi.ariseforyou.com";

// production
const API_BASE_URL = "https://prodapi.ariseforyou.com/portal";
const API_BASE_URL_IMAGE = "https://prodapi.ariseforyou.com";

const NewWebinarAndBlogsLanding = () => {
  const { id } = useParams();
  const [webinar, setWebinar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const formatTime = (timeString) => {
    if (!timeString) return "";

    try {
      const [hoursStr, minutesStr] = timeString.split(":");
      let hours = parseInt(hoursStr, 10);
      const minutes = minutesStr.padStart(2, "0"); // ensure two digits
      const ampm = hours >= 12 ? "PM" : "AM";

      hours = hours % 12 || 12; // Convert 0 → 12, 13 → 1, etc.
      return `${hours}:${minutes} ${ampm}`;
    } catch (e) {
      console.error("Error formatting time:", e);
      return timeString;
    }
  };

    const getDayWithSuffix = (day) => {
    if (day > 3 && day < 21) return `${day}th`; // handles 11th, 12th, 13th
    switch (day % 10) {
      case 1: return `${day}st`;
      case 2: return `${day}nd`;
      case 3: return `${day}rd`;
      default: return `${day}th`;
    }
  };

    const formatDate = (dateString) => {
    const dateObj = new Date(dateString);
    const day = getDayWithSuffix(dateObj.getDate());
    const month = dateObj.toLocaleString("en-IN", { month: "long" });
    const year = dateObj.getFullYear();
    return `${day} ${month}, ${year}`;
  };

  useEffect(() => {
    const fetchWebinar = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/webinars/${id}`);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        const data = await res.json();
        if (data.success) {
          setWebinar(data.result);
        } else {
          setError(data.message || "Failed to load webinar data.");
        }
      } catch (err) {
        console.error("Error fetching webinar:", err);
        setError(`Something went wrong while fetching webinar: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchWebinar();
  }, [id]);

  // --- Loading / Error / Empty States ---
  if (loading) return <p className="nwl-loading font-bold">Loading webinar details...</p>;
  if (error) return <p className="nwl-error">Error: {error}</p>;
  if (!webinar) return <p className="nwl-empty font-bold">No webinar data found.</p>;

  // --- Content Processing (like BlogDetail) ---
  let webinarContentHTML = "<p>No content available.</p>";

  if (webinar.description) {
    try {
      const rawContent = JSON.parse(webinar.description);
      const contentState = convertFromRaw(rawContent);
      webinarContentHTML = contentState.hasText()
        ? stateToHTML(contentState)
        : `<p>${webinar.description}</p>`;
    } catch (e) {
      // Not JSON → treat as plain text or HTML with paragraph mapping
      const paragraphs = webinar.description
        .split(/\r?\n/)
        .filter((p) => p.trim() !== "")
        .map((p) => `<p>${p}</p>`)
        .join("");
      webinarContentHTML = paragraphs;
    }

    // Replace blob image URLs with server URLs
    webinarContentHTML = webinarContentHTML.replace(
      /src="blob:[^"]+"/g,
      webinar.banner_image
        ? `src="${API_BASE_URL_IMAGE}/uploads/${webinar.banner_image}"`
        : 'src=""'
    );
  }

  // --- Format Date & Time ---
  const formatDateTime = (dateString, timeString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(`${dateString}T${timeString || "00:00"}`);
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
            <span>{webinar.webinar_name || "Untitled Webinar"}</span>
          </h1>
        </div>
        <div className="nwl-hero-image">
          {webinar.banner_image ? (
            <img
              src={`${API_BASE_URL_IMAGE}/uploads/${webinar.banner_image}`}
              alt={webinar.webinar_name || "Webinar Banner"}
            />
          ) : (
            <div className="nwl-no-image">No Banner Image Available</div>
          )}
        </div>
      </section>

      {/* Content Section */}
      <section className="nwl-content">
        <div className="nwl-webinar-details font-regular">
          {/* Webinar Description (Mapped properly) */}
          <div
            className="nwl-blog-content"
            dangerouslySetInnerHTML={{ __html: webinarContentHTML }}
          ></div>

          {/* Meta Information */}
          <div className="nwl-webinar-meta font-regular">
            {webinar.speakers?.length > 0 && (
              <>
                <p>
                  <span>Moderator:</span> {webinar.speakers[0].moderator}
                </p>
                <p>
                  <span>Speakers:</span>{" "}
                  {webinar.speakers.map((s) => s.name).join(", ")}
                </p>
              </>
            )}
            <p className="font-regular dateandtime">
               {formatDate(webinar.date)} | {formatTime(webinar.time)}
            </p>
          </div>

          {/* Register Button */}
          {webinar.link && (
            <div className="nwl-webinar-actions">
              <button
                className="st-register-btn font-bold"
                onClick={() => window.open(webinar.link, "_blank")}
              >
                Register Here
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default NewWebinarAndBlogsLanding;
