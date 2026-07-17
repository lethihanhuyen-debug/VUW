import { Project } from "@/types";

export const projects: Project[] = [
  // ---------------------------------------------------------------
  // Project 1
  // ---------------------------------------------------------------
  {
    slug: "vegetable-ecommerce-website",
    title: "Vegetable E-commerce Website",
    tagline: "A full-stack online store for browsing, ordering, and managing fresh vegetables.",
    period: "Jan 2025 – Apr 2025",
    category: "Full-Stack E-Commerce",
    techBadges: [
      "Responsive Frontend", "Angular", "Node.js", "Express", "MySQL",
      "JWT Authentication", "RESTful APIs", "CRUD", "Admin Dashboard",
      "Shopping Cart", "Order Management",
    ],
    repoUrl: null,
    liveUrl: null,
    coverImage: null,
    gallery: [],
    overview:
      "A full-stack e-commerce web application for buying and selling vegetables online, built with Angular on the front end and a Node.js/Express REST API backed by MySQL. The Angular client consumes the API through HttpClient, with JWT-secured routes protecting authenticated actions like checkout and admin management.",
    problemStatement:
      "Small vegetable retailers need a straightforward way to list products, take orders, and manage inventory online, while customers need a fast, responsive storefront to browse categories, build a cart, and check out securely.",
    objectives: [
      "Build a responsive storefront for browsing vegetables by category",
      "Provide secure, JWT-authenticated user accounts and checkout",
      "Expose RESTful CRUD APIs for products, categories, and orders",
      "Give admins a dashboard to manage catalog and order data",
      "Keep the Angular client and Express API cleanly decoupled via HttpClient",
    ],
    features: [
      { title: "Responsive Frontend", description: "Angular + Bootstrap 5 interface that adapts across desktop, tablet, and mobile." },
      { title: "Shopping Cart", description: "Customers add products to a cart and adjust quantities before checkout." },
      { title: "Order Management", description: "Order creation and tracking backed by RESTful order endpoints." },
      { title: "Admin Dashboard", description: "Manage products, categories, and orders from a dedicated admin area." },
      { title: "JWT Authentication", description: "Token-based login and authorization protecting user and admin routes." },
      { title: "CRUD APIs", description: "Full create/read/update/delete operations for products, categories, and orders." },
    ],
    architecture: {
      description:
        "A classic three-tier architecture: an Angular single-page application communicates over HTTP with an Express REST API, which reads and writes to a MySQL relational database.",
      layers: [
        { name: "Presentation", detail: "Angular SPA with component-based UI, Bootstrap 5 styling, and Angular HttpClient for API calls." },
        { name: "Application / API", detail: "Node.js + Express REST API exposing product, category, order, and auth endpoints, with JWT middleware guarding protected routes." },
        { name: "Data", detail: "MySQL database storing users, products, categories, and orders, accessed with CRUD queries." },
      ],
    },
    databaseDesign: {
      description:
        "The schema is organized around the resources exposed by the API: users (for authentication), products, categories, and orders, with an order line-item relation connecting orders to products.",
      diagramAvailable: false,
      entities: [
        { name: "User", fields: ["id", "name", "email", "passwordHash", "role"] },
        { name: "Category", fields: ["id", "name"] },
        { name: "Product", fields: ["id", "name", "price", "categoryId", "stock"] },
        { name: "Order", fields: ["id", "userId", "status", "createdAt"] },
        { name: "OrderItem", fields: ["id", "orderId", "productId", "quantity", "price"] },
      ],
    },
    folderStructure: {
      available: false,
      tree: [],
    },
    apiArchitecture: {
      description:
        "RESTful endpoints grouped by resource, matching the CV's description of building APIs for products, categories, and orders, secured with JWT authentication.",
      groups: [
        {
          resource: "Auth",
          description: "User registration, login, and JWT issuance.",
          endpoints: [
            { method: "POST", path: "/api/auth/register", description: "Create a new user account" },
            { method: "POST", path: "/api/auth/login", description: "Authenticate and receive a JWT" },
          ],
        },
        {
          resource: "Products",
          description: "CRUD operations for the product catalog.",
          endpoints: [
            { method: "GET", path: "/api/products", description: "List products" },
            { method: "GET", path: "/api/products/:id", description: "Get a single product" },
            { method: "POST", path: "/api/products", description: "Create a product (admin)" },
            { method: "PUT", path: "/api/products/:id", description: "Update a product (admin)" },
            { method: "DELETE", path: "/api/products/:id", description: "Remove a product (admin)" },
          ],
        },
        {
          resource: "Categories",
          description: "CRUD operations for product categories.",
          endpoints: [
            { method: "GET", path: "/api/categories", description: "List categories" },
            { method: "POST", path: "/api/categories", description: "Create a category (admin)" },
          ],
        },
        {
          resource: "Orders",
          description: "Order creation and management.",
          endpoints: [
            { method: "GET", path: "/api/orders", description: "List the current user's orders" },
            { method: "POST", path: "/api/orders", description: "Place a new order" },
            { method: "PUT", path: "/api/orders/:id", description: "Update order status (admin)" },
          ],
        },
      ],
    },
    authFlow: {
      available: true,
      steps: [
        "User submits email and password to the /api/auth/login endpoint",
        "Express validates credentials against the MySQL users table",
        "On success, the API signs and returns a JWT to the Angular client",
        "Angular stores the token and attaches it as a Bearer header on subsequent requests",
        "Express middleware verifies the JWT on protected routes before granting access",
        "Expired or invalid tokens are rejected, redirecting the user back to login",
      ],
    },
    userFlow: [
      "Browse vegetables by category on the Angular storefront",
      "View product details and add items to the shopping cart",
      "Register or log in to proceed to checkout",
      "Submit the order through the checkout flow",
      "Track order status from the account area",
      "Admins log in separately to manage products, categories, and incoming orders from the dashboard",
    ],
    challenges: [
      {
        challenge: "Keeping the Angular client and Express API cleanly decoupled while sharing authentication state.",
        solution: "Centralized API calls through Angular HttpClient services and an auth interceptor that attaches the JWT to every outgoing request.",
      },
      {
        challenge: "Modeling relational data for products, categories, and multi-item orders in MySQL.",
        solution: "Normalized the schema with a dedicated order-items table linking orders to products, enabling accurate CRUD operations on order contents.",
      },
      {
        challenge: "Restricting admin-only actions (managing products, categories, and orders) from regular customer accounts.",
        solution: "Implemented role-aware JWT authorization middleware on the Express side to guard admin routes.",
      },
    ],
    lessonsLearned: [
      "How to structure an Angular application around services and HttpClient for clean API integration",
      "Practical experience designing a relational schema that supports CRUD-heavy e-commerce workflows",
      "The mechanics of JWT-based authentication and authorization end to end, from issuing to verifying tokens",
    ],
    futureImprovements: [
      "Integrate a real payment gateway for checkout",
      "Add automated unit and integration tests for the Express API",
      "Add product search, filtering, and pagination",
      "Deploy the application with CI/CD to a cloud host",
    ],
  },

  // ---------------------------------------------------------------
  // Project 2
  // ---------------------------------------------------------------
  {
    slug: "ai-chatbot-website",
    title: "AI Chatbot Website",
    tagline: "A Flask-powered AI chatbot with semantic search over a Pinecone knowledge base.",
    period: "Mar 2025 – May 2025",
    category: "AI / LLM Application",
    techBadges: [
      "Python", "Flask", "LangChain", "Pinecone", "LLM", "Semantic Search",
      "Conversation Memory", "Prompt Engineering", "REST APIs", "Knowledge Base",
    ],
    repoUrl: null,
    liveUrl: null,
    coverImage: null,
    gallery: [],
    overview:
      "An AI chatbot web application built with Python and Flask, integrating multiple AI providers through REST APIs. LangChain orchestrates the LLM workflow, Pinecone provides semantic search over a knowledge base, and a Tailwind CSS front end delivers a responsive chat interface with persisted conversation history.",
    problemStatement:
      "Users need a conversational interface that can answer questions grounded in a specific knowledge base rather than generic model knowledge, while remaining responsive and easy to use across devices.",
    objectives: [
      "Build a Flask REST API that integrates multiple AI providers",
      "Implement semantic search over a knowledge base using Pinecone",
      "Apply prompt engineering and LangChain to structure reliable LLM workflows",
      "Persist conversation history so context carries across a session",
      "Ship a responsive chat UI with HTML, Tailwind CSS, and JavaScript",
    ],
    features: [
      { title: "Multi-Provider Integration", description: "Connects to multiple AI providers through REST APIs rather than a single hard-coded backend." },
      { title: "Semantic Search", description: "Pinecone Vector Database retrieves the most relevant knowledge base content for each query." },
      { title: "Conversation Memory", description: "Conversation history is stored as JSON so the assistant retains context." },
      { title: "Prompt Engineering", description: "Structured prompts and LangChain chains guide the LLM toward grounded, relevant answers." },
      { title: "Knowledge Base", description: "A retrieval layer lets the chatbot answer from a defined knowledge base instead of general knowledge alone." },
      { title: "Responsive Chat UI", description: "HTML, Tailwind CSS, and JavaScript front end that works across screen sizes." },
    ],
    architecture: {
      description:
        "A retrieval-augmented generation (RAG) style architecture: the Flask API receives chat requests, LangChain orchestrates retrieval from Pinecone and calls to the LLM provider, and the response streams back to a Tailwind CSS front end.",
      layers: [
        { name: "Presentation", detail: "HTML + Tailwind CSS + JavaScript chat interface calling the Flask REST API." },
        { name: "Application / Orchestration", detail: "Flask REST API with LangChain coordinating prompt construction and LLM provider calls." },
        { name: "Retrieval", detail: "Pinecone Vector Database performing semantic search over the knowledge base for relevant context." },
        { name: "Persistence", detail: "Conversation history stored as JSON to maintain context across a session." },
      ],
    },
    databaseDesign: {
      description:
        "Rather than a relational schema, this project's 'database' is a vector index: documents are embedded and stored in Pinecone for semantic retrieval, while conversation history is persisted as JSON records.",
      diagramAvailable: false,
      entities: [
        { name: "KnowledgeDocument", fields: ["id", "content", "embedding", "metadata"] },
        { name: "ConversationRecord", fields: ["sessionId", "role", "message", "timestamp"] },
      ],
    },
    folderStructure: {
      available: false,
      tree: [],
    },
    apiArchitecture: {
      description:
        "A Flask REST API exposing chat and knowledge endpoints, matching the CV's description of integrating multiple AI providers through REST APIs.",
      groups: [
        {
          resource: "Chat",
          description: "Send a message and receive an LLM-generated, context-aware response.",
          endpoints: [
            { method: "POST", path: "/api/chat", description: "Submit a user message and get an assistant reply" },
            { method: "GET", path: "/api/chat/history", description: "Retrieve stored conversation history" },
          ],
        },
        {
          resource: "Knowledge Base",
          description: "Semantic search over indexed content via Pinecone.",
          endpoints: [
            { method: "POST", path: "/api/knowledge/search", description: "Run a semantic search query against Pinecone" },
          ],
        },
      ],
    },
    authFlow: {
      available: false,
      steps: [],
    },
    userFlow: [
      "Open the chatbot interface in the browser",
      "Type a question into the chat input",
      "Flask forwards the query to LangChain, which retrieves relevant context from Pinecone",
      "The LLM provider generates a grounded response using that context",
      "The response is displayed in the chat window and appended to conversation history",
    ],
    challenges: [
      {
        challenge: "Grounding LLM responses in a specific knowledge base instead of generic model knowledge.",
        solution: "Implemented semantic search with Pinecone so relevant documents are retrieved and injected into the prompt before generation.",
      },
      {
        challenge: "Coordinating retrieval, prompt construction, and multiple AI providers without tangled backend code.",
        solution: "Used LangChain to structure the retrieval-augmented workflow into composable steps.",
      },
      {
        challenge: "Maintaining context across a multi-turn conversation.",
        solution: "Persisted conversation history as JSON and fed prior turns back into the prompt on each new request.",
      },
    ],
    lessonsLearned: [
      "Practical experience with retrieval-augmented generation and vector search using Pinecone",
      "How LangChain simplifies orchestrating prompts, retrieval, and LLM calls",
      "The importance of prompt engineering for getting consistent, grounded responses from an LLM",
    ],
    futureImprovements: [
      "Add streaming responses for a more real-time chat experience",
      "Move conversation history from JSON files to a proper database",
      "Add user accounts to keep conversation history per user",
      "Expand the knowledge base and add automated evaluation of response quality",
    ],
  },

  // ---------------------------------------------------------------
  // Project 3
  // ---------------------------------------------------------------
  {
    slug: "flower-ecommerce-website",
    title: "Flower E-commerce Website",
    tagline: "A responsive flower shop website with interactive, mobile-friendly browsing.",
    period: "Sep 2023 – Nov 2023",
    category: "Front-End Web Development",
    techBadges: ["HTML", "CSS", "JavaScript", "Responsive UI", "Interactive Design"],
    repoUrl: null,
    liveUrl: null,
    coverImage: null,
    gallery: [],
    overview:
      "A responsive flower e-commerce website built with HTML5, CSS3, and JavaScript. The project focuses on a user-friendly interface with interactive features and layouts optimized for both desktop and mobile devices.",
    problemStatement:
      "A flower shop needs an approachable, visually appealing website where customers can browse arrangements comfortably on any device, without the overhead of a full backend.",
    objectives: [
      "Build a fully responsive front-end using semantic HTML5 and CSS3",
      "Add interactive features with vanilla JavaScript",
      "Optimize layouts for both desktop and mobile devices",
      "Practice user-friendly interface design principles",
    ],
    features: [
      { title: "Responsive UI", description: "Layouts that adapt cleanly between desktop and mobile viewports." },
      { title: "Interactive Design", description: "JavaScript-driven interactive elements for a more engaging browsing experience." },
      { title: "User-Friendly Interface", description: "Clean HTML5/CSS3 structure focused on easy navigation of flower listings." },
    ],
    architecture: {
      description:
        "A static front-end project: semantic HTML5 provides structure, CSS3 handles styling and responsive layout, and vanilla JavaScript adds interactivity, with no backend server involved.",
      layers: [
        { name: "Presentation", detail: "HTML5 + CSS3 responsive layout." },
        { name: "Interaction", detail: "Vanilla JavaScript for interactive UI behavior." },
      ],
    },
    databaseDesign: {
      description: "This is a front-end-only project and does not use a database.",
      diagramAvailable: false,
      entities: [],
    },
    folderStructure: {
      available: false,
      tree: [],
    },
    apiArchitecture: {
      description: "This is a static front-end project and does not expose a REST API.",
      groups: [],
    },
    authFlow: {
      available: false,
      steps: [],
    },
    userFlow: [
      "Land on the homepage and browse flower categories",
      "View flower listings with interactive UI elements",
      "Navigate the responsive layout comfortably on desktop or mobile",
    ],
    challenges: [
      {
        challenge: "Making layouts look polished on both desktop and mobile without a CSS framework.",
        solution: "Hand-built responsive CSS3 layouts with media queries tailored to the flower catalog's content.",
      },
      {
        challenge: "Adding interactivity without a front-end framework.",
        solution: "Used vanilla JavaScript to implement interactive UI behavior directly against the DOM.",
      },
    ],
    lessonsLearned: [
      "Fundamentals of responsive design with hand-written CSS3",
      "How to structure interactive behavior with vanilla JavaScript before adopting frameworks",
    ],
    futureImprovements: [
      "Migrate the interface to a component framework for maintainability",
      "Add a backend to support real product data and orders",
      "Add accessibility improvements (ARIA labels, keyboard navigation)",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
