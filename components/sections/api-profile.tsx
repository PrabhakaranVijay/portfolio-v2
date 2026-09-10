// "use client";

// import { useState } from "react";
// // import "./ApiProfile.css";

// type ProfileResponse = {
//   name: string;
//   role: string;
//   location: string;
//   education: string;
//   focus: string[];
//   status: string;
//   response_time: string;
// };

// const profileResponse: ProfileResponse = {
//   name: "Prabhakaran Vijay",
//   role: "AI/ML Engineer",
//   location: "Bangalore, India",
//   education: "B.Tech CSE (AI/ML), Alliance University",
//   focus: ["RAG pipelines", "computer vision", "full-stack"],
//   status: "open_to_work",
//   response_time: "< 24h",
// };

// export default function ApiProfile() {
//   const [endpoint, setEndpoint] = useState("/prabhakaranvijay");

//   const [response, setResponse] =
//     useState<ProfileResponse | Record<string, unknown>>(
//       profileResponse
//     );

//   const [status, setStatus] = useState("200 OK");

//   const sendRequest = () => {
//     const path = endpoint.trim();

//     if (
//       path === "/prabhakaranvijay" ||
//       path === "/prabhakaranvijay/"
//     ) {
//       setStatus("200 OK");
//       setResponse(profileResponse);
//       return;
//     }

//     setStatus("404 NOT FOUND");

//     setResponse({
//       error: "Endpoint not found",
//       requested: path || "/",
//       available: ["/prabhakaranvijay"],
//     });
//   };

//   const handleKeyDown = (
//     event: React.KeyboardEvent<HTMLInputElement>
//   ) => {
//     if (event.key === "Enter") {
//       sendRequest();
//     }
//   };

//   return (
//     <div className="api-main">

//       {/* LEFT — GET REQUEST */}
//       <section className="api-request-pane">

//         <div className="api-request-content">

//           <div className="api-request-heading">
//             <span className="api-tag">
//               GET Request
//             </span>
//           </div>

//           {/* Request Card */}
//           <div className="api-request-card">

//             <div className="api-request-card-head">
//               <span className="api-request-method">
//                 GET
//               </span>

//               <span className="api-request-label">
//                 REQUEST
//               </span>
//             </div>

//             <div className="api-request-input-row">

//               <span className="api-method-big">
//                 GET
//               </span>

//               <input
//                 type="text"
//                 value={endpoint}
//                 onChange={(event) =>
//                   setEndpoint(event.target.value)
//                 }
//                 onKeyDown={handleKeyDown}
//                 className="api-endpoint-input"
//                 spellCheck={false}
//                 aria-label="API endpoint"
//               />

//               <button
//                 type="button"
//                 onClick={sendRequest}
//                 className="api-send-button"
//               >
//                 Send
//               </button>

//             </div>

//             <div className="api-request-meta">
//               <span>HTTP</span>
//               <span>•</span>
//               <span>GET</span>
//               <span>•</span>
//               <span>application/json</span>
//             </div>

//           </div>


//           {/* Endpoint description */}
//           <div className="api-request-description">

//             <span className="api-tag">
//               Endpoint
//             </span>

//             <p>
//               Send a <strong>GET</strong> request to retrieve
//               my public profile data.
//             </p>

//           </div>


//           {/* Example */}
//           <div className="api-request-example">

//             <span className="api-tag">
//               Try It
//             </span>

//             <button
//               type="button"
//               className="api-mini-request"
//               onClick={() => {
//                 setEndpoint("/prabhakaranvijay");
//               }}
//             >
//               <span>GET</span>

//               <code>
//                 /prabhakaranvijay
//               </code>

//               <span className="api-mini-arrow">
//                 →
//               </span>
//             </button>

//           </div>

//         </div>

//       </section>


//       {/* RIGHT — JSON RESPONSE */}
//       <section className="api-response-pane">

//         <div className="api-response-window">

//           {/* Header */}
//           <div className="api-code-head">

//             <div className="api-code-dots">
//               <span />
//               <span />
//               <span />
//             </div>


//             <div className="api-response-status">

//               <span className="api-status-dot" />

//               <span>
//                 {status}
//               </span>

//             </div>


//             <div className="api-code-title">
//               [ .JSON ]
//             </div>

//           </div>


//           {/* JSON */}
//           <div className="api-code-body">

//             <pre>
//               <code>
//                 {JSON.stringify(response, null, 2)}
//               </code>
//             </pre>

//           </div>


//           {/* Response badge */}
//           <div className="api-response-badge">

//             <span className="api-check">
//               ✓
//             </span>

//             <span>
//               Response{" "}
//               {status.startsWith("200")
//                 ? "200"
//                 : "404"}
//             </span>

//           </div>

//         </div>

//       </section>

//     </div>
//   );
// }

"use client";

import { useState } from "react";

type ProfileResponse = {
  name: string;
  role: string;
  location: string;
  education: string;
  focus: string[];
  status: string;
  response_time: string;
};

const profileResponse: ProfileResponse = {
  name: "Prabhakaran Vijay",
  role: "AI/ML Engineer",
  location: "Bangalore, India",
  education: "B.Tech CSE (AI/ML), Alliance University",
  focus: [
    "RAG pipelines",
    "computer vision",
    "full-stack",
  ],
  status: "open_to_work",
  response_time: "< 24h",
};

export default function ApiProfile() {
  const [endpoint, setEndpoint] =
    useState("/prabhakaranvijay");

  const [response, setResponse] =
    useState<ProfileResponse | Record<string, unknown>>(
      profileResponse
    );

  const [status, setStatus] = useState("200 OK");

  const sendRequest = () => {
    const path = endpoint.trim();

    if (
      path === "/prabhakaranvijay" ||
      path === "/prabhakaranvijay/"
    ) {
      setStatus("200 OK");
      setResponse(profileResponse);
    } else {
      setStatus("404 NOT FOUND");

      setResponse({
        error: "Endpoint not found",
        requested: path || "/",
        available: ["/prabhakaranvijay"],
      });
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter") {
      sendRequest();
    }
  };

  return (
    <div className="api-browser">

      {/* =================================================
          BROWSER CHROME
      ================================================= */}

      <div className="api-browser-chrome">

        <div className="api-chrome-dots">
          <span />
          <span />
          <span />
        </div>

        <div className="api-address-bar">
          <div className="api-address-circle" />
          <div className="api-address-line" />
        </div>

        <div className="api-browser-actions">
          <span />
          <span />
        </div>

      </div>


      {/* =================================================
          WEBSITE FRAME
      ================================================= */}

      <div className="api-site-frame">

        {/* =================================================
            NAVIGATION
        ================================================= */}

        <nav className="api-site-nav">

          {/* LEFT */}
          <div className="api-nav-left">

            <div className="api-nav-circle" />

            <div className="api-nav-line" />

            <div className="api-nav-tag">
              Logo
            </div>

          </div>


          {/* CENTER */}
          <div className="api-nav-center">

            <div className="api-nav-tag">
              Navigation
            </div>

            <div className="api-nav-placeholder" />
            <div className="api-nav-placeholder" />
            <div className="api-nav-placeholder" />
            <div className="api-nav-placeholder" />

          </div>


          {/* RIGHT */}
          <div className="api-nav-right">

            <div className="api-nav-tag">
              Button
            </div>

            <div className="api-nav-line api-nav-line-right" />

          </div>

        </nav>


        {/* =================================================
            API CONTENT
        ================================================= */}

        <div className="api-main">

          {/* ===============================================
              LEFT — REQUEST
          =============================================== */}

          <section className="api-request-pane">

            <div className="api-request-content">

              <div className="api-request-heading">
                <span className="api-tag">
                  GET Request
                </span>
              </div>


              <div className="api-request-card">

                <div className="api-request-card-head">

                  <span className="api-request-method">
                    GET
                  </span>

                  <span className="api-request-label">
                    REQUEST
                  </span>

                </div>


                <div className="api-request-input-row">

                  <span className="api-method-big">
                    GET
                  </span>

                  <input
                    value={endpoint}
                    onChange={(event) =>
                      setEndpoint(event.target.value)
                    }
                    onKeyDown={handleKeyDown}
                    className="api-endpoint-input"
                    spellCheck={false}
                    aria-label="API endpoint"
                  />

                  <button
                    type="button"
                    onClick={sendRequest}
                    className="api-send-button"
                  >
                    Send
                  </button>

                </div>


                <div className="api-request-meta">

                  <span>HTTP</span>

                  <span>•</span>

                  <span>GET</span>

                  <span>•</span>

                  <span>
                    application/json
                  </span>

                </div>

              </div>


              {/* Endpoint */}

              <div className="api-request-description">

                <span className="api-tag">
                  Endpoint
                </span>

                <p>
                  Send a <strong>GET</strong> request
                  to retrieve my public profile data.
                </p>

              </div>


              {/* Try It */}

              <div className="api-request-example">

                <span className="api-tag">
                  Try It
                </span>

                <button
                  type="button"
                  className="api-mini-request"
                  onClick={() =>
                    setEndpoint(
                      "/prabhakaranvijay"
                    )
                  }
                >
                  <span>GET</span>

                  <code>
                    /prabhakaranvijay
                  </code>

                  <span className="api-mini-arrow">
                    →
                  </span>
                </button>

              </div>

            </div>

          </section>


          {/* ===============================================
              RIGHT — RESPONSE
          =============================================== */}

          <section className="api-response-pane">

            <div className="api-response-window">

              {/* Header */}

              <div className="api-code-head">

                <div className="api-code-dots">
                  <span />
                  <span />
                  <span />
                </div>


                <div className="api-response-status">

                  <span className="api-status-dot" />

                  <span>
                    {status}
                  </span>

                </div>


                <div className="api-code-title">
                  [ .JSON ]
                </div>

              </div>


              {/* JSON */}

              <div className="api-code-body">

                <pre>
                  <code>
                    {JSON.stringify(
                      response,
                      null,
                      2
                    )}
                  </code>
                </pre>

              </div>


              {/* Badge */}

              <div className="api-response-badge">

                <span className="api-check">
                  ✓
                </span>

                <span>
                  Response{" "}
                  {status.startsWith("200")
                    ? "200"
                    : "404"}
                </span>

              </div>

            </div>

          </section>

        </div>

      </div>

    </div>
  );
}