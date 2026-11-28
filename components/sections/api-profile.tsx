// // "use client";

// // import { useState } from "react";
// // // import "./ApiProfile.css";

// // type ProfileResponse = {
// //   name: string;
// //   role: string;
// //   location: string;
// //   education: string;
// //   focus: string[];
// //   status: string;
// //   response_time: string;
// // };

// // const profileResponse: ProfileResponse = {
// //   name: "Prabhakaran Vijay",
// //   role: "AI/ML Engineer",
// //   location: "Bangalore, India",
// //   education: "B.Tech CSE (AI/ML), Alliance University",
// //   focus: ["RAG pipelines", "computer vision", "full-stack"],
// //   status: "open_to_work",
// //   response_time: "< 24h",
// // };

// // export default function ApiProfile() {
// //   const [endpoint, setEndpoint] = useState("/prabhakaranvijay");

// //   const [response, setResponse] =
// //     useState<ProfileResponse | Record<string, unknown>>(
// //       profileResponse
// //     );

// //   const [status, setStatus] = useState("200 OK");

// //   const sendRequest = () => {
// //     const path = endpoint.trim();

// //     if (
// //       path === "/prabhakaranvijay" ||
// //       path === "/prabhakaranvijay/"
// //     ) {
// //       setStatus("200 OK");
// //       setResponse(profileResponse);
// //       return;
// //     }

// //     setStatus("404 NOT FOUND");

// //     setResponse({
// //       error: "Endpoint not found",
// //       requested: path || "/",
// //       available: ["/prabhakaranvijay"],
// //     });
// //   };

// //   const handleKeyDown = (
// //     event: React.KeyboardEvent<HTMLInputElement>
// //   ) => {
// //     if (event.key === "Enter") {
// //       sendRequest();
// //     }
// //   };

// //   return (
// //     <div className="api-main">

// //       {/* LEFT — GET REQUEST */}
// //       <section className="api-request-pane">

// //         <div className="api-request-content">

// //           <div className="api-request-heading">
// //             <span className="api-tag">
// //               GET Request
// //             </span>
// //           </div>

// //           {/* Request Card */}
// //           <div className="api-request-card">

// //             <div className="api-request-card-head">
// //               <span className="api-request-method">
// //                 GET
// //               </span>

// //               <span className="api-request-label">
// //                 REQUEST
// //               </span>
// //             </div>

// //             <div className="api-request-input-row">

// //               <span className="api-method-big">
// //                 GET
// //               </span>

// //               <input
// //                 type="text"
// //                 value={endpoint}
// //                 onChange={(event) =>
// //                   setEndpoint(event.target.value)
// //                 }
// //                 onKeyDown={handleKeyDown}
// //                 className="api-endpoint-input"
// //                 spellCheck={false}
// //                 aria-label="API endpoint"
// //               />

// //               <button
// //                 type="button"
// //                 onClick={sendRequest}
// //                 className="api-send-button"
// //               >
// //                 Send
// //               </button>

// //             </div>

// //             <div className="api-request-meta">
// //               <span>HTTP</span>
// //               <span>•</span>
// //               <span>GET</span>
// //               <span>•</span>
// //               <span>application/json</span>
// //             </div>

// //           </div>


// //           {/* Endpoint description */}
// //           <div className="api-request-description">

// //             <span className="api-tag">
// //               Endpoint
// //             </span>

// //             <p>
// //               Send a <strong>GET</strong> request to retrieve
// //               my public profile data.
// //             </p>

// //           </div>


// //           {/* Example */}
// //           <div className="api-request-example">

// //             <span className="api-tag">
// //               Try It
// //             </span>

// //             <button
// //               type="button"
// //               className="api-mini-request"
// //               onClick={() => {
// //                 setEndpoint("/prabhakaranvijay");
// //               }}
// //             >
// //               <span>GET</span>

// //               <code>
// //                 /prabhakaranvijay
// //               </code>

// //               <span className="api-mini-arrow">
// //                 →
// //               </span>
// //             </button>

// //           </div>

// //         </div>

// //       </section>


// //       {/* RIGHT — JSON RESPONSE */}
// //       <section className="api-response-pane">

// //         <div className="api-response-window">

// //           {/* Header */}
// //           <div className="api-code-head">

// //             <div className="api-code-dots">
// //               <span />
// //               <span />
// //               <span />
// //             </div>


// //             <div className="api-response-status">

// //               <span className="api-status-dot" />

// //               <span>
// //                 {status}
// //               </span>

// //             </div>


// //             <div className="api-code-title">
// //               [ .JSON ]
// //             </div>

// //           </div>


// //           {/* JSON */}
// //           <div className="api-code-body">

// //             <pre>
// //               <code>
// //                 {JSON.stringify(response, null, 2)}
// //               </code>
// //             </pre>

// //           </div>


// //           {/* Response badge */}
// //           <div className="api-response-badge">

// //             <span className="api-check">
// //               ✓
// //             </span>

// //             <span>
// //               Response{" "}
// //               {status.startsWith("200")
// //                 ? "200"
// //                 : "404"}
// //             </span>

// //           </div>

// //         </div>

// //       </section>

// //     </div>
// //   );
// // }

// "use client";

// import { useState } from "react";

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
//   focus: [
//     "RAG pipelines",
//     "computer vision",
//     "full-stack",
//   ],
//   status: "open_to_work",
//   response_time: "< 24h",
// };

// export default function ApiProfile() {
//   const [endpoint, setEndpoint] =
//     useState("/prabhakaranvijay");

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
//     } else {
//       setStatus("404 NOT FOUND");

//       setResponse({
//         error: "Endpoint not found",
//         requested: path || "/",
//         available: ["/prabhakaranvijay"],
//       });
//     }
//   };

//   const handleKeyDown = (
//     event: React.KeyboardEvent<HTMLInputElement>
//   ) => {
//     if (event.key === "Enter") {
//       sendRequest();
//     }
//   };

//   return (
//     <div className="api-browser">

//       {/* =================================================
//           BROWSER CHROME
//       ================================================= */}

//       <div className="api-browser-chrome">

//         <div className="api-chrome-dots">
//           <span />
//           <span />
//           <span />
//         </div>

//         <div className="api-address-bar">
//           <div className="api-address-circle" />
//           <div className="api-address-line" />
//         </div>

//         <div className="api-browser-actions">
//           <span />
//           <span />
//         </div>

//       </div>


//       {/* =================================================
//           WEBSITE FRAME
//       ================================================= */}

//       <div className="api-site-frame">

//         {/* =================================================
//             NAVIGATION
//         ================================================= */}

//         <nav className="api-site-nav">

//           {/* LEFT */}
//           <div className="api-nav-left">

//             <div className="api-nav-circle" />

//             <div className="api-nav-line" />

//             <div className="api-nav-tag">
//               Logo
//             </div>

//           </div>


//           {/* CENTER */}
//           <div className="api-nav-center">

//             <div className="api-nav-tag">
//               Navigation
//             </div>

//             <div className="api-nav-placeholder" />
//             <div className="api-nav-placeholder" />
//             <div className="api-nav-placeholder" />
//             <div className="api-nav-placeholder" />

//           </div>


//           {/* RIGHT */}
//           <div className="api-nav-right">

//             <div className="api-nav-tag">
//               Button
//             </div>

//             <div className="api-nav-line api-nav-line-right" />

//           </div>

//         </nav>


//         {/* =================================================
//             API CONTENT
//         ================================================= */}

//         <div className="api-main">

//           {/* ===============================================
//               LEFT — REQUEST
//           =============================================== */}

//           <section className="api-request-pane">

//             <div className="api-request-content">

//               <div className="api-request-heading">
//                 <span className="api-tag">
//                   GET Request
//                 </span>
//               </div>


//               <div className="api-request-card">

//                 <div className="api-request-card-head">

//                   <span className="api-request-method">
//                     GET
//                   </span>

//                   <span className="api-request-label">
//                     REQUEST
//                   </span>

//                 </div>


//                 <div className="api-request-input-row">

//                   <span className="api-method-big">
//                     GET
//                   </span>

//                   <input
//                     value={endpoint}
//                     onChange={(event) =>
//                       setEndpoint(event.target.value)
//                     }
//                     onKeyDown={handleKeyDown}
//                     className="api-endpoint-input"
//                     spellCheck={false}
//                     aria-label="API endpoint"
//                   />

//                   <button
//                     type="button"
//                     onClick={sendRequest}
//                     className="api-send-button"
//                   >
//                     Send
//                   </button>

//                 </div>


//                 <div className="api-request-meta">

//                   <span>HTTP</span>

//                   <span>•</span>

//                   <span>GET</span>

//                   <span>•</span>

//                   <span>
//                     application/json
//                   </span>

//                 </div>

//               </div>


//               {/* Endpoint */}

//               <div className="api-request-description">

//                 <span className="api-tag">
//                   Endpoint
//                 </span>

//                 <p>
//                   Send a <strong>GET</strong> request
//                   to retrieve my public profile data.
//                 </p>

//               </div>


//               {/* Try It */}

//               <div className="api-request-example">

//                 <span className="api-tag">
//                   Try It
//                 </span>

//                 <button
//                   type="button"
//                   className="api-mini-request"
//                   onClick={() =>
//                     setEndpoint(
//                       "/prabhakaranvijay"
//                     )
//                   }
//                 >
//                   <span>GET</span>

//                   <code>
//                     /prabhakaranvijay
//                   </code>

//                   <span className="api-mini-arrow">
//                     →
//                   </span>
//                 </button>

//               </div>

//             </div>

//           </section>


//           {/* ===============================================
//               RIGHT — RESPONSE
//           =============================================== */}

//           <section className="api-response-pane">

//             <div className="api-response-window">

//               {/* Header */}

//               <div className="api-code-head">

//                 <div className="api-code-dots">
//                   <span />
//                   <span />
//                   <span />
//                 </div>


//                 <div className="api-response-status">

//                   <span className="api-status-dot" />

//                   <span>
//                     {status}
//                   </span>

//                 </div>


//                 <div className="api-code-title">
//                   [ .JSON ]
//                 </div>

//               </div>


//               {/* JSON */}

//               <div className="api-code-body">

//                 <pre>
//                   <code>
//                     {JSON.stringify(
//                       response,
//                       null,
//                       2
//                     )}
//                   </code>
//                 </pre>

//               </div>


//               {/* Badge */}

//               <div className="api-response-badge">

//                 <span className="api-check">
//                   ✓
//                 </span>

//                 <span>
//                   Response{" "}
//                   {status.startsWith("200")
//                     ? "200"
//                     : "404"}
//                 </span>

//               </div>

//             </div>

//           </section>

//         </div>

//       </div>

//     </div>
//   );
// }



"use client";

import { useState } from "react";

import apiList from "@/content/api/api-list.json";

type ApiDefinition = {
  method: string;
  path: string;
  description: string;
  file: string;
};

type ApiListResponse = {
  apis: ApiDefinition[];
};

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

const apiRegistry = apiList as ApiListResponse;

// Import every endpoint JSON here.
//
// This keeps the browser component client-safe while allowing
// the actual API registry to remain in content/api.
import profileResponse from "@/content/api/profile.json";
import projectsResponse from "@/content/api/projects.json";
import experienceResponse from "@/content/api/experience.json";

const apiResponses: Record<string, JsonValue> = {
  "./profile.json": profileResponse,
  "./projects.json": projectsResponse,
  "./experience.json": experienceResponse,
};

export default function ApiProfile() {
  const [endpoint, setEndpoint] = useState("");

  const [response, setResponse] =
    useState<JsonValue | null>(null);

  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const [statusText, setStatusText] = useState("");

  const sendRequest = (requestedPath = endpoint) => {
    const path = requestedPath.trim().replace(/\/+$/, "") || "/";

    const api = apiRegistry.apis.find(
      (item) =>
        item.method === "GET" &&
        item.path.replace(/\/+$/, "") === path
    );

    if (!api) {
      setStatus("error");
      setStatusText("404 NOT FOUND");

      setResponse({
        error: "Endpoint not found",
        requested: path,
        available: apiRegistry.apis.map(
          (item) => item.path
        ),
      });

      return;
    }

    const data = apiResponses[api.file];

    if (!data) {
      setStatus("error");
      setStatusText("404 NOT FOUND");

      setResponse({
        error: "Response file not found",
        requested: path,
      });

      return;
    }

    setStatus("success");
    setStatusText("200 OK");
    setResponse(data);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter") {
      if (event.nativeEvent.isComposing || event.keyCode === 229) {
        return;
      }
      event.preventDefault();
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

          <div className="api-nav-left">

            <div className="api-nav-circle" />

            <div className="api-nav-line" />

            <div className="api-nav-tag">
              Logo
            </div>

          </div>


          <div className="api-nav-center">

            <div className="api-nav-tag">
              Navigation
            </div>

            <div className="api-nav-placeholder" />
            <div className="api-nav-placeholder" />
            <div className="api-nav-placeholder" />
            <div className="api-nav-placeholder" />

          </div>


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

          {/* =================================================
              LEFT — REQUEST
          ================================================= */}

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
                    placeholder="/endpoint"
                  />

                  <button
                    type="button"
                    onClick={() => sendRequest()}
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


              {/* =================================================
                  ENDPOINT
              ================================================= */}

              <div className="api-request-description">

                <span className="api-tag">
                  Endpoint
                </span>

                <p>
                  Send a <strong>GET</strong> request
                  to retrieve public API data.
                </p>

              </div>


              {/* =================================================
                  TRY IT
              ================================================= */}

              <div className="api-request-example">

                <span className="api-tag">
                  Try It
                </span>


                <div className="api-endpoint-list">

                  {apiRegistry.apis.map((api) => (

                    <button
                      key={`${api.method}-${api.path}`}
                      type="button"
                      className="api-mini-request"
                      onClick={() => {
                        setEndpoint(api.path);
                        sendRequest(api.path);
                      }}
                    >

                      <span className="api-mini-method">
                        {api.method}
                      </span>

                      <code>
                        {api.path}
                      </code>

                      <span className="api-mini-description">
                        {api.description}
                      </span>

                      <span className="api-mini-arrow">
                        →
                      </span>

                    </button>

                  ))}

                </div>

              </div>

            </div>

          </section>


          {/* =================================================
              RIGHT — RESPONSE
          ================================================= */}

          <section className="api-response-pane">

            <div className="api-response-window">

              {/* Header */}

              <div className="api-code-head">

                <div className="api-code-dots">
                  <span />
                  <span />
                  <span />
                </div>


                <div
                  className={`api-response-status ${
                    status === "success"
                      ? "is-success"
                      : status === "error"
                        ? "is-error"
                        : ""
                  }`}
                >

                  <span className="api-status-dot" />

                  <span>
                    {statusText || "NO RESPONSE"}
                  </span>

                </div>


                <div className="api-code-title">
                  [ .JSON ]
                </div>

              </div>


              {/* JSON */}

              <div className="api-code-body">

                {response !== null ? (
                  <JsonViewer value={response} />
                ) : (
                  <div className="api-empty-response">
                    <span>⌁</span>
                    <p>
                      Send a GET request to view
                      the response.
                    </p>
                  </div>
                )}

              </div>


              {/* Badge */}

              {response !== null && (
                <div
                  className={`api-response-badge ${
                    status === "success"
                      ? "is-success"
                      : "is-error"
                  }`}
                >

                  <span className="api-check">
                    {status === "success" ? "✓" : "!"}
                  </span>

                  <span>
                    Response{" "}
                    {status === "success"
                      ? "200"
                      : "404"}
                  </span>

                </div>
              )}

            </div>

          </section>

        </div>

      </div>
    </div>
  );
}


/* =========================================================
   JSON VIEWER
========================================================= */

function JsonViewer({
  value,
  indent = 0,
}: {
  value: JsonValue;
  indent?: number;
}) {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return (
      <span
        className={`api-json-value ${
          value === null
            ? "is-null"
            : typeof value === "string"
              ? "is-string"
              : typeof value === "number"
                ? "is-number"
                : "is-boolean"
        }`}
      >
        {JSON.stringify(value)}
      </span>
    );
  }

  if (Array.isArray(value)) {
    return (
      <>
        <span className="api-json-bracket">[</span>

        {value.map((item, index) => (
          <div
            key={index}
            className="api-json-line"
            style={{ paddingLeft: `${indent + 20}px` }}
          >
            <JsonViewer
              value={item}
              indent={indent + 20}
            />

            {index < value.length - 1 && (
              <span className="api-json-punctuation">
                ,
              </span>
            )}
          </div>
        ))}

        <span
          className="api-json-bracket"
          style={{
            paddingLeft: `${indent}px`,
          }}
        >
          ]
        </span>
      </>
    );
  }

  const entries = Object.entries(value);

  return (
    <>
      <span className="api-json-bracket">
        {"{"}
      </span>

      {entries.map(([key, item], index) => (
        <div
          key={key}
          className="api-json-line"
          style={{
            paddingLeft: `${indent + 20}px`,
          }}
        >

          <span className="api-json-key">
            &quot;{key}&quot;
          </span>

          <span className="api-json-punctuation">
            :{" "}
          </span>

          <JsonViewer
            value={item}
            indent={indent + 20}
          />

          {index < entries.length - 1 && (
            <span className="api-json-punctuation">
              ,
            </span>
          )}

        </div>
      ))}

      <span
        className="api-json-bracket"
        style={{
          paddingLeft: `${indent}px`,
        }}
      >
        {"}"}
      </span>
    </>
  );
}
