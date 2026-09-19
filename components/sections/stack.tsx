"use client";

import { useState } from "react";
import { SectionLabel } from "../ui/section-label";

type Category =
  | "CORE"
  | "AI / ML"
  | "APPLICATION"
  | "DATA"
  | "INFRA";

type StackItem = {
  id: string;
  name: string;
  description: string;
  type: string;
};

type GraphNode = StackItem & {
  x: number;
  y: number;
};

type CategoryData = {
  title: string;
  subtitle: string;
  items: StackItem[];
  nodes: GraphNode[];
  connections: [string, string][];
};

const categoryData: Record<Category, CategoryData> = {
  CORE: {
    title: "Core",
    subtitle: "Languages that form the foundation of my systems.",
    items: [
      {
        id: "python",
        name: "Python",
        type: "Language",
        description:
          "Primary language for AI/ML, automation, data processing and backend development.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        type: "Language",
        description:
          "Typed JavaScript used for building reliable frontend and full-stack applications.",
      },
      {
        id: "javascript",
        name: "JavaScript",
        type: "Language",
        description:
          "Core language for web applications and JavaScript runtime development.",
      },
      {
        id: "java",
        name: "Java",
        type: "Language",
        description:
          "Used for backend and enterprise application development.",
      },
      {
        id: "sql",
        name: "SQL",
        type: "Language",
        description:
          "Used for relational data querying, modelling and database operations.",
      },
    ],
    nodes: [
      {
        id: "python",
        name: "Python",
        type: "Language",
        description:
          "Primary language for AI/ML, automation, data processing and backend development.",
        x: 50,
        y: 25,
      },
      {
        id: "typescript",
        name: "TypeScript",
        type: "Language",
        description:
          "Typed JavaScript used for building reliable frontend and full-stack applications.",
        x: 28,
        y: 50,
      },
      {
        id: "javascript",
        name: "JavaScript",
        type: "Language",
        description:
          "Core language for web applications and JavaScript runtime development.",
        x: 72,
        y: 50,
      },
      {
        id: "java",
        name: "Java",
        type: "Language",
        description:
          "Used for backend and enterprise application development.",
        x: 32,
        y: 78,
      },
      {
        id: "sql",
        name: "SQL",
        type: "Language",
        description:
          "Used for relational data querying, modelling and database operations.",
        x: 68,
        y: 78,
      },
    ],
    connections: [
      ["python", "typescript"],
      ["python", "javascript"],
      ["typescript", "java"],
      ["typescript", "sql"],
      ["javascript", "sql"],
    ],
  },

  "AI / ML": {
    title: "AI / ML",
    subtitle:
      "Tools for building, evaluating and observing intelligent systems.",
    items: [
      {
        id: "pytorch",
        name: "PyTorch",
        type: "Deep Learning",
        description:
          "Deep learning framework used for model development, experimentation and computer vision.",
      },
      {
        id: "tensorflow",
        name: "TensorFlow",
        type: "Deep Learning",
        description:
          "Machine learning framework for training and deploying models.",
      },
      {
        id: "huggingface",
        name: "HuggingFace",
        type: "Models",
        description:
          "Transformer models and tooling for NLP, LLM and multimodal applications.",
      },
      {
        id: "langchain",
        name: "LangChain",
        type: "LLM",
        description:
          "Framework for composing LLM applications, retrieval pipelines and agents.",
      },
      {
        id: "hermes",
        name: "Hermes Agent",
        type: "Agents",
        description:
          "Agentic AI tooling and experimentation.",
      },
      {
        id: "mlflow",
        name: "MLflow",
        type: "MLOps",
        description:
          "Experiment tracking and machine learning lifecycle management.",
      },
      {
        id: "langfuse",
        name: "Langfuse",
        type: "Observability",
        description:
          "Tracing, monitoring and observability for LLM applications.",
      },
      {
        id: "ragas",
        name: "Ragas",
        type: "Evaluation",
        description:
          "Evaluation framework for retrieval augmented generation systems.",
      },
    ],
    nodes: [
      {
        id: "langchain",
        name: "LangChain",
        type: "LLM",
        description:
          "Framework for composing LLM applications, retrieval pipelines and agents.",
        x: 50,
        y: 17,
      },
      {
        id: "pytorch",
        name: "PyTorch",
        type: "Deep Learning",
        description:
          "Deep learning framework used for model development, experimentation and computer vision.",
        x: 25,
        y: 40,
      },
      {
        id: "huggingface",
        name: "HuggingFace",
        type: "Models",
        description:
          "Transformer models and tooling for NLP, LLM and multimodal applications.",
        x: 75,
        y: 40,
      },
      {
        id: "tensorflow",
        name: "TensorFlow",
        type: "Deep Learning",
        description:
          "Machine learning framework for training and deploying models.",
        x: 22,
        y: 68,
      },
      {
        id: "hermes",
        name: "Hermes Agent",
        type: "Agents",
        description:
          "Agentic AI tooling and experimentation.",
        x: 50,
        y: 68,
      },
      {
        id: "ragas",
        name: "Ragas",
        type: "Evaluation",
        description:
          "Evaluation framework for retrieval augmented generation systems.",
        x: 78,
        y: 68,
      },
      {
        id: "mlflow",
        name: "MLflow",
        type: "MLOps",
        description:
          "Experiment tracking and machine learning lifecycle management.",
        x: 35,
        y: 90,
      },
      {
        id: "langfuse",
        name: "Langfuse",
        type: "Observability",
        description:
          "Tracing, monitoring and observability for LLM applications.",
        x: 65,
        y: 90,
      },
    ],
    connections: [
      ["langchain", "pytorch"],
      ["langchain", "huggingface"],
      ["langchain", "hermes"],
      ["pytorch", "tensorflow"],
      ["pytorch", "mlflow"],
      ["huggingface", "ragas"],
      ["hermes", "ragas"],
      ["hermes", "langfuse"],
      ["mlflow", "langfuse"],
    ],
  },

  APPLICATION: {
    title: "Application",
    subtitle:
      "Frontend and backend technologies used to turn ideas into products.",
    items: [
      {
        id: "react",
        name: "React.js",
        type: "Frontend",
        description:
          "Component-based UI library used for interactive web applications.",
      },
      {
        id: "next",
        name: "Next.js",
        type: "Full Stack",
        description:
          "React framework for production-grade full-stack applications.",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        type: "Styling",
        description:
          "Utility-first CSS framework for building custom interfaces.",
      },
      {
        id: "fastapi",
        name: "FastAPI",
        type: "Backend",
        description:
          "High-performance Python framework for building APIs.",
      },
      {
        id: "spring",
        name: "Spring Boot",
        type: "Backend",
        description:
          "Java framework for production backend and enterprise applications.",
      },
      {
        id: "node",
        name: "Node.js",
        type: "Runtime",
        description:
          "JavaScript runtime used for backend and server-side applications.",
      },
      {
        id: "express",
        name: "Express.js",
        type: "Backend",
        description:
          "Minimal Node.js framework for APIs and web services.",
      },
      {
        id: "rest",
        name: "REST APIs",
        type: "Architecture",
        description:
          "API architecture used for communication between services and applications.",
      },
    ],
    nodes: [
      {
        id: "react",
        name: "React.js",
        type: "Frontend",
        description:
          "Component-based UI library used for interactive web applications.",
        x: 25,
        y: 20,
      },
      {
        id: "next",
        name: "Next.js",
        type: "Full Stack",
        description:
          "React framework for production-grade full-stack applications.",
        x: 72,
        y: 20,
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        type: "Styling",
        description:
          "Utility-first CSS framework for building custom interfaces.",
        x: 50,
        y: 40,
      },
      {
        id: "fastapi",
        name: "FastAPI",
        type: "Backend",
        description:
          "High-performance Python framework for building APIs.",
        x: 22,
        y: 65,
      },
      {
        id: "spring",
        name: "Spring Boot",
        type: "Backend",
        description:
          "Java framework for production backend and enterprise applications.",
        x: 50,
        y: 65,
      },
      {
        id: "node",
        name: "Node.js",
        type: "Runtime",
        description:
          "JavaScript runtime used for backend and server-side applications.",
        x: 78,
        y: 65,
      },
      {
        id: "express",
        name: "Express.js",
        type: "Backend",
        description:
          "Minimal Node.js framework for APIs and web services.",
        x: 35,
        y: 88,
      },
      {
        id: "rest",
        name: "REST APIs",
        type: "Architecture",
        description:
          "API architecture used for communication between services and applications.",
        x: 65,
        y: 88,
      },
    ],
    connections: [
      ["react", "next"],
      ["react", "tailwind"],
      ["next", "node"],
      ["tailwind", "fastapi"],
      ["fastapi", "spring"],
      ["spring", "node"],
      ["fastapi", "express"],
      ["node", "express"],
      ["node", "rest"],
      ["spring", "rest"],
    ],
  },

  DATA: {
    title: "Data",
    subtitle:
      "Storage, caching and vector search infrastructure behind applications.",
    items: [
      {
        id: "postgres",
        name: "PostgreSQL",
        type: "Database",
        description:
          "Relational database used for structured application data.",
      },
      {
        id: "mysql",
        name: "MySQL",
        type: "Database",
        description:
          "Relational database for structured data and application workloads.",
      },
      {
        id: "redis",
        name: "Redis",
        type: "Cache",
        description:
          "In-memory data store used for caching and fast data access.",
      },
      {
        id: "pgvector",
        name: "PGvector",
        type: "Vector DB",
        description:
          "PostgreSQL extension for storing and querying vector embeddings.",
      },
    ],
    nodes: [
      {
        id: "postgres",
        name: "PostgreSQL",
        type: "Database",
        description:
          "Relational database used for structured application data.",
        x: 50,
        y: 25,
      },
      {
        id: "pgvector",
        name: "PGvector",
        type: "Vector DB",
        description:
          "PostgreSQL extension for storing and querying vector embeddings.",
        x: 28,
        y: 55,
      },
      {
        id: "mysql",
        name: "MySQL",
        type: "Database",
        description:
          "Relational database for structured data and application workloads.",
        x: 72,
        y: 55,
      },
      {
        id: "redis",
        name: "Redis",
        type: "Cache",
        description:
          "In-memory data store used for caching and fast data access.",
        x: 50,
        y: 82,
      },
    ],
    connections: [
      ["postgres", "pgvector"],
      ["postgres", "mysql"],
      ["postgres", "redis"],
      ["pgvector", "redis"],
    ],
  },

  INFRA: {
    title: "Infrastructure",
    subtitle:
      "The tooling I use to ship, deploy and operate applications.",
    items: [
      {
        id: "git",
        name: "Git",
        type: "Version Control",
        description:
          "Distributed version control for tracking and managing code.",
      },
      {
        id: "github",
        name: "GitHub",
        type: "Collaboration",
        description:
          "Code hosting, collaboration and source management.",
      },
      {
        id: "docker",
        name: "Docker",
        type: "Containers",
        description:
          "Containerization platform for reproducible application environments.",
      },
      {
        id: "kubernetes",
        name: "Kubernetes",
        type: "Orchestration",
        description:
          "Container orchestration for deploying and scaling applications.",
      },
      {
        id: "actions",
        name: "GitHub Actions",
        type: "CI/CD",
        description:
          "Automation platform for continuous integration and deployment.",
      },
      {
        id: "nginx",
        name: "Nginx",
        type: "Web Server",
        description:
          "Web server and reverse proxy used in application infrastructure.",
      },
      {
        id: "aws",
        name: "AWS",
        type: "Cloud",
        description:
          "Cloud infrastructure including ECS and S3.",
      },
      {
        id: "ecs",
        name: "ECS",
        type: "Cloud",
        description:
          "AWS container service used for deploying containerized applications.",
      },
    ],
    nodes: [
      {
        id: "git",
        name: "Git",
        type: "Version Control",
        description:
          "Distributed version control for tracking and managing code.",
        x: 20,
        y: 25,
      },
      {
        id: "github",
        name: "GitHub",
        type: "Collaboration",
        description:
          "Code hosting, collaboration and source management.",
        x: 50,
        y: 25,
      },
      {
        id: "docker",
        name: "Docker",
        type: "Containers",
        description:
          "Containerization platform for reproducible application environments.",
        x: 80,
        y: 25,
      },
      {
        id: "actions",
        name: "GitHub Actions",
        type: "CI/CD",
        description:
          "Automation platform for continuous integration and deployment.",
        x: 30,
        y: 58,
      },
      {
        id: "kubernetes",
        name: "Kubernetes",
        type: "Orchestration",
        description:
          "Container orchestration for deploying and scaling applications.",
        x: 70,
        y: 58,
      },
      {
        id: "nginx",
        name: "Nginx",
        type: "Web Server",
        description:
          "Web server and reverse proxy used in application infrastructure.",
        x: 30,
        y: 85,
      },
      {
        id: "aws",
        name: "AWS",
        type: "Cloud",
        description:
          "Cloud infrastructure including ECS and S3.",
        x: 70,
        y: 85,
      },
      {
        id: "ecs",
        name: "ECS",
        type: "Cloud",
        description:
          "AWS container service used for deploying containerized applications.",
        x: 50,
        y: 98,
      },
    ],
    connections: [
      ["git", "github"],
      ["github", "docker"],
      ["github", "actions"],
      ["docker", "kubernetes"],
      ["docker", "nginx"],
      ["kubernetes", "aws"],
      ["nginx", "aws"],
      ["aws", "ecs"],
    ],
  },
};

const categories = Object.keys(
  categoryData
) as Category[];

export default function Stack() {
  const [category, setCategory] =
    useState<Category>("AI / ML");

  const [activeId, setActiveId] =
    useState<string | null>(null);

  const data = categoryData[category];

  const activeItem = data.items.find(
    (item) => item.id === activeId
  );

  const isRelated = (id: string) => {
    if (!activeId) return true;

    if (id === activeId) return true;

    return data.connections.some(
      ([a, b]) =>
        (a === activeId && b === id) ||
        (b === activeId && a === id)
    );
  };

  const nodeMap = Object.fromEntries(
    data.nodes.map((node) => [node.id, node])
  );

  return (
    <section className="stack-section">

      {/* =================================================
          TOP HEADING
      ================================================= */}

      <div className="stack-heading">

        <div>
          <SectionLabel
                index="02"
                total="06"
                label="TECHNOLOGY STACK"
            />

          <h2>
            Technologies I build with.
          </h2>

          <p>
            A map of the tools, frameworks and
            infrastructure behind my work.
          </p>
        </div>

        <span className="stack-total">
          30+ technologies
        </span>

      </div>


      {/* =================================================
          MAIN THREE COLUMN SYSTEM
      ================================================= */}

      <div className="stack-system">

        {/* =================================================
            COLUMN 1 — STACK LIST
        ================================================= */}

        <aside className="stack-list-column">

          <div className="stack-column-label">
            STACK
          </div>


          <div className="stack-categories">

            {categories.map((item, index) => (

              <button
                key={item}
                type="button"
                className={[
                  "stack-category",
                  category === item
                    ? "is-active"
                    : "",
                ].join(" ")}
                onClick={() => {
                  setCategory(item);
                  setActiveId(null);
                }}
              >

                <span className="stack-category-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>
                  {item}
                </span>

                <span className="stack-category-arrow">
                  →
                </span>

              </button>

            ))}

          </div>


          <div className="stack-list-divider" />


          {/* Current category */}

          <div className="stack-current-category">

            <div className="stack-current-title">
              {data.title}
            </div>

            <div className="stack-capsules">

              {data.items.map((item) => (

                <button
                  key={item.id}
                  type="button"
                  className={[
                    "stack-capsule",
                    activeId === item.id
                      ? "is-active"
                      : "",
                  ].join(" ")}
                  onMouseEnter={() =>
                    setActiveId(item.id)
                  }
                  onMouseLeave={() =>
                    setActiveId(null)
                  }
                  onFocus={() =>
                    setActiveId(item.id)
                  }
                  onBlur={() =>
                    setActiveId(null)
                  }
                >
                  {item.name}
                </button>

              ))}

            </div>

          </div>

        </aside>


        {/* =================================================
            COLUMN 2 — GRAPH
        ================================================= */}

        <main className="stack-graph-column">

          <div className="stack-graph-header">

            <div>
              <span className="stack-graph-kicker">
                0{categories.indexOf(category) + 1}
              </span>

              <h3>
                {data.title}
              </h3>
            </div>

            <span className="stack-graph-subtitle">
              {data.subtitle}
            </span>

          </div>


          <div className="stack-graph">

            <svg
              className="stack-connections"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >

              {data.connections.map(
                ([from, to], index) => {

                  const a = nodeMap[from];
                  const b = nodeMap[to];

                  if (!a || !b) return null;

                  const active =
                    !activeId ||
                    from === activeId ||
                    to === activeId;

                  return (
                    <line
                      key={`${from}-${to}-${index}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      className={[
                        "stack-connection",
                        active
                          ? "is-active"
                          : "is-dimmed",
                      ].join(" ")}
                    />
                  );
                }
              )}

            </svg>


            {data.nodes.map((node) => {

              const related =
                isRelated(node.id);

              return (
                <button
                  key={node.id}
                  type="button"
                  className={[
                    "stack-node",
                    activeId === node.id
                      ? "is-selected"
                      : "",
                    !related
                      ? "is-dimmed"
                      : "",
                  ].join(" ")}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                  }}
                  onMouseEnter={() =>
                    setActiveId(node.id)
                  }
                  onMouseLeave={() =>
                    setActiveId(null)
                  }
                  onFocus={() =>
                    setActiveId(node.id)
                  }
                  onBlur={() =>
                    setActiveId(null)
                  }
                >

                  <span className="stack-node-square">
                    <span />
                  </span>

                  <span className="stack-node-label">
                    {node.name}
                  </span>

                </button>
              );
            })}

          </div>

        </main>


        {/* =================================================
            COLUMN 3 — INSPECTOR
        ================================================= */}

        <aside
          className={[
            "stack-info-column",
            activeItem
              ? "has-content"
              : "",
          ].join(" ")}
        >

          {activeItem && (

            <div className="stack-inspector">

              <div className="stack-inspector-top">

                <span className="stack-inspector-index">
                  {String(
                    data.items.findIndex(
                      (item) =>
                        item.id === activeItem.id
                    ) + 1
                  ).padStart(2, "0")}
                </span>

                <span className="stack-inspector-type">
                  {activeItem.type}
                </span>

              </div>


              <h4>
                {activeItem.name}
              </h4>


              <div className="stack-inspector-line" />


              <p>
                {activeItem.description}
              </p>


              <div className="stack-inspector-meta">

                <span>
                  CATEGORY
                </span>

                <strong>
                  {data.title}
                </strong>

              </div>

            </div>

          )}

        </aside>

      </div>


      {/* =================================================
          FOOTER
      ================================================= */}

      <div className="stack-footer">

        <span>
          {String(data.nodes.length).padStart(2, "0")}
          {" "}
          nodes
        </span>

        <span className="stack-footer-divider" />

        <span>
          {String(data.connections.length).padStart(2, "0")}
          {" "}
          connections
        </span>

        <span className="stack-footer-status">
          ● SYSTEM MAP
        </span>

      </div>

    </section>
  );
}
