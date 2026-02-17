import type { Project } from "@/types/project";
import { CDN_BASE } from "@/lib/constants";

export const projects: Project[] = [
  // ─── WEB PROJECTS ───────────────────────────────────────────────────────────
  {
    slug: "skillsync",
    title: "SkillSync",
    type: "web",
    description:
      "An AI-powered resume analysis and optimization platform that helps job seekers tailor their resumes to specific job descriptions using OpenAI GPT-4o, with PDF processing, categorized improvement suggestions, and persistent analysis history.",
    shortDescription: "AI-powered resume optimizer using GPT-4o",
    techStack: [
      "React",
      "Vite",
      "TailwindCSS",
      "Node.js",
      "Express",
      "Supabase",
      "OpenAI GPT-4o",
      "pdf.js-extract",
      "Render",
      "Vercel",
    ],
    thumbnail: "/images/skillsyncThumb.png",
    liveUrl: "https://skillsyncapp.org",
    githubUrl: "https://github.com/austinprofenius/skillsync",
    featured: true,
    year: 2025,
    context: "UNCC Capstone",
    videoUrl: `${CDN_BASE}/videos/SkillSyncDemo.mp4`,
    role: ["Full-Stack Developer", "Project Lead"],
    timeline: "Aug 2024 – Nov 2025",
    overview: [
      "SkillSync is a full-stack web application that uses OpenAI's GPT-4o to analyze resumes against job descriptions and provide actionable, categorized suggestions for improvement.",
      "Users upload their resume as a PDF and paste a target job description. The platform extracts the resume text with pdf.js-extract, sends it alongside the job description to GPT-4o, and returns structured feedback across multiple categories: keyword gaps, bullet point updates, section additions, section removals, and wording improvements.",
      "All analyses are persisted in a Supabase PostgreSQL database with Row Level Security, so users can revisit past results. Authentication is handled via Supabase Auth with httpOnly cookie sessions managed by the Express backend.",
      "Note: If you're interested in testing out the live site, please send me a message — the Supabase database and Render hosting services spin down after extended periods of inactivity and may need a moment to wake up.",
    ],
    problems: [
      "Job seekers often submit generic resumes that don't align with specific job description requirements, leading to lower ATS scores and fewer callbacks",
      "Manually comparing a resume to a job description is tedious and it's easy to miss critical keyword gaps or outdated phrasing",
      "Existing resume tools provide surface-level feedback without actionable, categorized suggestions tied to the actual target role",
    ],
    solutions: [
      "Integrated OpenAI GPT-4o with a structured prompt that returns categorized suggestions (keyword gaps, bullet updates, section changes, wording improvements) as parseable JSON",
      "Built a PDF processing pipeline using pdf.js-extract on the backend to reliably convert uploaded resumes into plain text for AI analysis",
      "Implemented persistent analysis history with Supabase PostgreSQL and Row Level Security so each user can only access their own data",
      "Created a polished React frontend with TailwindCSS that presents suggestions in an organized, easy-to-act-on format with expandable detail sections",
    ],
    technicalDetails: [
      {
        title: "GPT-4o Integration & Structured Prompting",
        description:
          "The Express backend sends the extracted resume text and job description to OpenAI's GPT-4o API with a carefully engineered prompt that enforces JSON output. The response is parsed into five suggestion categories: keyword_gaps, bullet_updates, section_additions, section_removals, and wording_improvements — each with specific, actionable items.",
        highlighted: true,
      },
      {
        title: "PDF Processing Pipeline",
        description:
          "Resume PDFs are uploaded via Multer, then processed server-side using pdf.js-extract to convert the document into structured text. This approach handles multi-page resumes and various PDF formats reliably without requiring client-side processing.",
        highlighted: true,
      },
      {
        title: "Supabase Auth with httpOnly Cookies",
        description:
          "Authentication uses Supabase Auth on the backend with httpOnly cookie sessions rather than storing tokens in localStorage. The Express server manages sign-up, login, logout, and session refresh endpoints, providing a more secure auth flow.",
        highlighted: false,
      },
      {
        title: "Row Level Security (RLS)",
        description:
          "The Supabase PostgreSQL database uses Row Level Security policies so that each user can only read and write their own analysis records. This is enforced at the database level, not just the application layer.",
        highlighted: false,
      },
      {
        title: "React Frontend with Vite",
        description:
          "The client is a React 18 app bundled with Vite for fast HMR and builds. React Router v6 handles client-side routing between the upload page, results view, and analysis history. TailwindCSS provides the styling system.",
        highlighted: false,
      },
    ],
    outcomes: [
      { value: "GPT-4o", label: "AI Analysis" },
      { value: "5", label: "Suggestion Categories" },
      { value: "Supabase", label: "Auth + Database" },
      { value: "PDF", label: "Resume Parsing" },
    ],
    keyFeatures: [
      { icon: "psychology", label: "AI Resume Analysis" },
      { icon: "picture_as_pdf", label: "PDF Upload & Parsing" },
      { icon: "category", label: "Categorized Suggestions" },
      { icon: "history", label: "Analysis History" },
      { icon: "lock", label: "Secure Auth (RLS)" },
      { icon: "work", label: "Job Description Matching" },
    ],
    nextProject: "bike-bazaar",
  },
  {
    slug: "bike-bazaar",
    title: "The Bike Bazaar",
    type: "web",
    description:
      "A server-rendered marketplace for bicycle lovers to browse, buy, and sell bikes and accessories. Users can create accounts, post listings with images, make offers on bikes, and manage their own listings.",
    shortDescription: "Bicycle marketplace with offers & listings",
    techStack: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "EJS",
      "bcrypt",
      "Multer",
      "express-validator",
    ],
    thumbnail: "/images/BikeBazaarThumb.png",
    liveUrl: "https://thebikebazaar.com",
    githubUrl: "https://github.com/austinprofenius/thebikebazaar",
    featured: true,
    year: 2024,
    context: "UNCC Course Project",
    videoUrl: `${CDN_BASE}/videos/bikebazaarDemoFixed.mp4`,
    role: ["Full-Stack Developer"],
    timeline: "Spring 2024",
    overview: [
      "The Bike Bazaar is a full-stack Node.js web application where users can sign up, post bicycles for sale, browse all listings, and submit offers on bikes they're interested in.",
      "The app uses server-side rendering with EJS templates, MongoDB via Mongoose for data persistence, and Express for routing and middleware. Authentication is handled with bcrypt password hashing and express-session for session management.",
      "Sellers can create listings with a title, condition, price, details, and uploaded images (handled by Multer). Buyers can browse all available bikes, search listings, and make offers directly through the platform.",
    ],
    problems: [
      "Needed a platform that supports the full lifecycle of a bike listing — creation, browsing, offers, and management — all in one place",
      "User authentication and authorization had to be handled securely with proper session management",
      "File uploads for listing images required server-side handling and validation",
    ],
    solutions: [
      "Built a complete CRUD workflow for bike listings with Mongoose models for Bike, User, and Offer collections",
      "Implemented secure authentication using bcrypt for password hashing and express-session for persistent login sessions",
      "Used Multer middleware for image uploads with server-side file storage",
      "Added input validation with express-validator to sanitize user submissions",
    ],
    technicalDetails: [
      {
        title: "MVC Architecture",
        description:
          "The app follows a Model-View-Controller pattern with Mongoose schemas in models/ (Bike, User, Offer), route handlers in controllers/, Express route definitions in routes/, and EJS templates in views/ with shared partials for header, footer, nav, and flash messages.",
        highlighted: true,
      },
      {
        title: "Authentication & Sessions",
        description:
          "User passwords are hashed with bcrypt before storage. Express-session manages login state with server-side sessions. Auth middleware protects routes that require login and ensures users can only edit or delete their own listings.",
        highlighted: true,
      },
      {
        title: "Image Uploads with Multer",
        description:
          "Listing images are uploaded via Multer middleware, stored on the server in an images/ directory, and served as static assets. Each listing supports image attachments to showcase the bike being sold.",
        highlighted: false,
      },
      {
        title: "Offer System",
        description:
          "Buyers can submit offers on any listing. Offers are stored as a separate Mongoose model linked to both the bike listing and the user who made the offer, allowing sellers to review and manage incoming offers.",
        highlighted: false,
      },
    ],
    outcomes: [
      { value: "Live", label: "Production Site" },
      { value: "MVC", label: "Architecture" },
      { value: "CRUD", label: "Full Lifecycle" },
      { value: "MongoDB", label: "Database" },
    ],
    keyFeatures: [
      { icon: "pedal_bike", label: "Bike Listings" },
      { icon: "local_offer", label: "Offer System" },
      { icon: "person", label: "User Accounts" },
      { icon: "image", label: "Image Uploads" },
      { icon: "search", label: "Search Listings" },
      { icon: "edit", label: "Manage Listings" },
    ],
    nextProject: "kinetic",
  },
  {
    slug: "kinetic",
    title: "Kinetic",
    type: "web",
    thumbnail: "/images/KineticThumbnail.png",
    description:
      "A social media web application built with Flask and SQLite where users can create accounts, make posts, add friends, like and comment on posts, and send direct messages.",
    shortDescription: "Flask social media platform",
    techStack: ["Python", "Flask", "SQLAlchemy", "SQLite", "Jinja2", "Bootstrap 4"],
    githubUrl: "https://github.com/austinprofenius/Kinetic",
    featured: true,
    year: 2023,
    context: "UNCC Course Project",
    videoUrl: `${CDN_BASE}/videos/kinetic-demo.mp4`,
    role: ["Full-Stack Developer"],
    timeline: "Spring 2023",
    overview: [
      "Kinetic is a full-stack social media application where users can register, create profiles with profile pictures, publish posts, and interact with other users through likes, comments, and direct messaging.",
      "The app includes a friend system for adding and viewing friends, a search feature to find users by name, and a real-time-style messaging interface for private conversations between users.",
      "Built with Flask on the backend using SQLAlchemy for ORM and SQLite for the database, with Jinja2 templates and Bootstrap 4 for the frontend.",
    ],
    problems: [
      "Needed to build a full social media experience with multiple interacting features — posts, comments, likes, friends, and messaging — all within a single Flask application",
      "User authentication and session management had to be handled securely with profile picture uploads",
      "Direct messaging required a chat-based interface linking conversations between two users",
    ],
    solutions: [
      "Designed SQLAlchemy models to handle the relationships between users, posts, comments, likes, friendships, and messages",
      "Implemented session-based authentication with profile picture upload support via Flask's file handling",
      "Built a chat system with separate views for listing conversations and viewing message threads between users",
      "Used Jinja2 template inheritance with a base layout for consistent navigation across all pages",
    ],
    technicalDetails: [
      {
        title: "SQLAlchemy Data Models",
        description:
          "The database layer uses SQLAlchemy ORM with models for User, Post, Comment, Like, Friend, Chat, and Message. Relationships between models handle the social graph — friendships, post interactions, and message threads.",
        highlighted: true,
      },
      {
        title: "Session-Based Authentication",
        description:
          "Users register and log in with session-based auth managed by Flask. Profile pictures are uploaded and stored in the static directory, linked to user accounts.",
        highlighted: true,
      },
      {
        title: "Direct Messaging System",
        description:
          "The messaging feature includes a chat list view showing all active conversations and a message thread view for each chat. Messages are stored with sender/receiver relationships and displayed chronologically.",
        highlighted: false,
      },
      {
        title: "Jinja2 Templating",
        description:
          "All pages extend a base template with a shared navbar. Individual templates handle login, registration, home feed, user profiles, post detail, friends list, search results, chat list, and message threads.",
        highlighted: false,
      },
    ],
    outcomes: [
      { value: "8+", label: "Core Features" },
      { value: "Flask", label: "Backend" },
      { value: "SQLite", label: "Database" },
      { value: "CRUD", label: "Full Lifecycle" },
    ],
    keyFeatures: [
      { icon: "article", label: "Posts & Feed" },
      { icon: "thumb_up", label: "Likes & Comments" },
      { icon: "group", label: "Friend System" },
      { icon: "chat", label: "Direct Messages" },
      { icon: "person", label: "User Profiles" },
      { icon: "search", label: "User Search" },
    ],
    nextProject: "snap-and-track",
  },
  {
    slug: "iceburg",
    title: "ICEBURG",
    type: "web",
    description:
      "Award-winning Chrome extension built at Hack@Davidson that integrates YouTube transcript extraction, page content analysis, a click-and-drag screenshot tool with Tesseract OCR, and Flask WebSockets for real-time streaming — all powered by Cloudflare.",
    shortDescription: "Hackathon-winning Chrome extension with AI & OCR",
    techStack: [
      "JavaScript",
      "Python",
      "Flask",
      "Cloudflare",
      "Tesseract OCR",
      "YouTube API",
      "WebSockets",
      "HTML",
      "CSS",
    ],
    githubUrl: "https://github.com/AustinProfenius/ICEBURG_FINAL",
    featured: true,
    year: 2024,
    context: "Hack@Davidson Hackathon",
    role: ["Full-Stack Developer"],
    timeline: "February 2–4, 2024",
    overview: [
      "ICEBURG is a Chrome extension built in 48 hours at the Hack@Davidson hackathon, where it won Best AI Project for its Cloudflare-powered content analysis capabilities.",
      "The extension extracts YouTube transcripts via the YouTube API, pulls page content (tested with 100K+ characters) for analysis, and includes a custom JavaScript click-and-drag screenshot tool that feeds into Tesseract OCR for dynamic text extraction from images.",
      "A Flask backend with WebSockets streams real-time results and UI updates back to the extension as content is being processed.",
    ],
    problems: [
      "Extracting useful information from web pages, YouTube videos, and images requires switching between multiple separate tools",
      "Long-form page content and video transcripts need to be analyzed quickly without manual copy-pasting",
      "OCR tools typically require uploading files to external services rather than capturing content directly in the browser",
    ],
    solutions: [
      "Built a unified Chrome extension that handles YouTube transcripts, page content extraction, and screenshot OCR in one tool",
      "Integrated the YouTube API to automatically extract and analyze video transcripts",
      "Engineered a JavaScript click-and-drag screenshot tool that captures arbitrary screen regions and passes them to Tesseract OCR",
      "Implemented Flask WebSockets to stream processing results and UI updates back to the extension in real time",
    ],
    technicalDetails: [
      {
        title: "YouTube Transcript Extraction",
        description:
          "The extension hooks into YouTube pages to extract full video transcripts via the YouTube API, making them available for analysis and summarization without leaving the browser.",
        highlighted: true,
      },
      {
        title: "Click-and-Drag Screenshot + OCR",
        description:
          "A custom JavaScript tool lets users click and drag to select any region of the page. The captured screenshot is sent to Tesseract OCR on the Flask backend for text extraction.",
        highlighted: true,
      },
      {
        title: "Flask WebSocket Streaming",
        description:
          "The Flask backend uses WebSockets to stream real-time processing results and UI updates back to the Chrome extension, providing immediate feedback as content is analyzed.",
        highlighted: false,
      },
      {
        title: "Large Content Handling",
        description:
          "The page content extractor was tested with 100K+ characters of content, ensuring reliable extraction and analysis of long-form articles, documentation, and other text-heavy pages.",
        highlighted: false,
      },
    ],
    outcomes: [
      { value: "1st", label: "Best AI Project" },
      { value: "48hrs", label: "Hackathon Build" },
      { value: "100K+", label: "Chars Tested" },
      { value: "Real-time", label: "WebSocket Streaming" },
    ],
    keyFeatures: [
      { icon: "emoji_events", label: "Best AI Project Award" },
      { icon: "extension", label: "Chrome Extension" },
      { icon: "subtitles", label: "YouTube Transcripts" },
      { icon: "screenshot_region", label: "Screenshot OCR" },
      { icon: "stream", label: "Real-time Streaming" },
      { icon: "cloud", label: "Cloudflare Powered" },
    ],
    nextProject: "my-messenger",
  },

  // ─── DATA SCIENCE PROJECTS ──────────────────────────────────────────────────
  {
    slug: "snap-and-track",
    title: "Snap & Track Vision Pipeline",
    type: "data-science",
    description:
      "The core feature of Snap & Track, a mobile nutrition tracking app in the late stages of development. This vision pipeline takes a food photo with metadata and outputs identified foods matched to real FDC database rows, along with estimated mass. Owned by Profenius Development LLC.",
    shortDescription: "Core vision pipeline for Snap & Track app",
    techStack: [
      "Python",
      "Docker",
      "Neon PostgreSQL",
      "YAML",
      "JSONL",
    ],
    featured: true,
    year: 2025,
    context: "Profenius Development LLC",
    role: ["ML Engineer", "Sole Developer"],
    timeline: "Jun 2025 – Present",
    overview: [
      "Snap & Track is a mobile nutrition tracking app currently in the late stages of development. This page highlights its key feature: the food vision pipeline. It accepts a food photo with metadata and outputs identified foods matched to real USDA FoodData Central rows from a scraped database, along with estimated mass. Photo in, matched FDC foods + mass out.",
      "The greater part of the pipeline is the alignment engine — taking a predicted food and reliably matching it to the correct entry in the FDC database. This is a deceptively hard problem with many edge cases, and the bulk of the engineering effort lives here.",
      "The MVP runs in a Docker container, deriving matches from an entire 1M+ row scraped FDC database in Neon PostgreSQL. The pipeline has been evaluated against 459 ground-truth dishes prioritized for having the most accurate nutrition data. LiDAR-based volume detection is planned as a future enhancement.",
      "The codebase includes a robust testing suite with 27+ test modules covering alignment guards, stage-specific behavior, form normalization, cooking conversions, telemetry schema validation, end-to-end pipeline tests, and batch evaluations. Documentation spans 110+ files including runbooks, deployment checklists, sprint plans, and phase completion reports.",
      "The pipeline has been successfully integrated into the Snap & Track mobile app.",
    ],
    pipelineSteps: [
      {
        name: "Image Input",
        description: "Food photo with metadata enters the pipeline",
        icon: "photo_camera",
        status: "complete",
      },
      {
        name: "Food Identification",
        description: "Identify individual food items in the image",
        icon: "search",
        status: "complete",
      },
      {
        name: "Mass Estimation",
        description: "Estimate the mass of each identified food",
        icon: "scale",
        status: "complete",
      },
      {
        name: "Nutrition Alignment",
        description: "Match foods to real FDC rows from scraped database",
        icon: "restaurant",
        status: "complete",
      },
      {
        name: "LiDAR Volume Detection",
        description: "3D volume estimation using device LiDAR",
        icon: "view_in_ar",
        status: "pending",
      },
    ],
    outcomes: [
      { value: "1M+", label: "FDC Database Rows" },
      { value: "459", label: "Ground Truth Dishes" },
      { value: "27+", label: "Test Modules" },
      { value: "110+", label: "Doc Files" },
    ],
    keyFeatures: [
      { icon: "restaurant", label: "Food Identification" },
      { icon: "scale", label: "Mass Estimation" },
      { icon: "storage", label: "1M+ Row FDC Database" },
      { icon: "science", label: "27+ Test Modules" },
      { icon: "description", label: "110+ Doc Files" },
      { icon: "phone_iphone", label: "Integrated into App" },
    ],
    nextProject: "movie-profitability-ml",
  },
  {
    slug: "movie-profitability-ml",
    title: "Predicting Movie Profitability",
    type: "data-science",
    thumbnail: "/images/dataminingFinalReportThumbnail.png",
    description:
      "A machine learning research project analyzing what factors drive movie profitability, using ensemble methods and feature engineering on a comprehensive film dataset.",
    shortDescription: "ML movie profitability predictor",
    techStack: ["Python", "scikit-learn", "Pandas", "Matplotlib", "NumPy"],
    featured: true,
    year: 2024,
    context: "ITSC 3156 – Data Science",
    pdfUrl: "/3156 Final Project Report.pdf",
    role: ["Data Scientist", "Researcher"],
    timeline: "Sep 2024 – Dec 2024",
    overview: [
      "This research project investigated what pre-release factors best predict a movie's financial success using machine learning classification and regression models.",
      "The study analyzed a dataset of 5,000+ films, engineering features from budget, genre, cast popularity, release timing, and production company data.",
    ],
    methodology: [
      "Collected and cleaned data from TMDb API covering 5,000+ films from 2000–2023",
      "Engineered 25+ features including cast popularity scores, genre combinations, and seasonal release indicators",
      "Compared Logistic Regression, Random Forest, Gradient Boosting, and SVM classifiers",
      "Used 5-fold cross-validation with stratified sampling to prevent class imbalance bias",
      "Applied SHAP values for model interpretability and feature importance analysis",
    ],
    results: [
      "Random Forest achieved 78% accuracy in predicting profitability (ROI > 1.5x)",
      "Budget-to-cast-popularity ratio was the strongest single predictor of profitability",
      "Release month and genre interaction features improved accuracy by 6% over base models",
      "SHAP analysis revealed that franchise sequels have 2.3x higher predicted profitability",
    ],
    pipelineSteps: [
      {
        name: "Data Collection",
        description: "TMDb API scraping and dataset assembly",
        icon: "cloud_download",
        status: "complete",
      },
      {
        name: "Feature Engineering",
        description: "25+ features from raw film metadata",
        icon: "engineering",
        status: "complete",
      },
      {
        name: "Model Training",
        description: "4 classifiers with hyperparameter tuning",
        icon: "model_training",
        status: "complete",
      },
      {
        name: "Evaluation",
        description: "Cross-validation, confusion matrix, SHAP",
        icon: "assessment",
        status: "complete",
      },
      {
        name: "Report & Analysis",
        description: "Final paper with findings and visualizations",
        icon: "description",
        status: "complete",
      },
    ],
    technicalDetails: [
      {
        title: "Feature Engineering Pipeline",
        description:
          "Automated pipeline transforms raw TMDb data into 25+ features including cast popularity aggregates, genre one-hot encodings, and temporal features.",
        highlighted: true,
      },
      {
        title: "Model Interpretability",
        description:
          "SHAP (SHapley Additive exPlanations) values provide per-prediction feature importance, revealing that budget efficiency matters more than raw budget size.",
        highlighted: false,
      },
    ],
    outcomes: [
      { value: "78%", label: "Prediction Accuracy" },
      { value: "5,000+", label: "Films Analyzed" },
      { value: "25+", label: "Features Engineered" },
    ],
    keyFeatures: [
      { icon: "analytics", label: "Predictive Models" },
      { icon: "dataset", label: "5K+ Film Dataset" },
      { icon: "insights", label: "SHAP Analysis" },
      { icon: "description", label: "Research Paper" },
    ],
    nextProject: "iceburg",
  },

  // ─── ANDROID PROJECTS ───────────────────────────────────────────────────────
  {
    slug: "my-messenger",
    title: "MYMessenger",
    type: "android",
    description:
      "A real-time Android messaging application with user authentication, contact management, and push notifications built with Firebase.",
    shortDescription: "Real-time Android messenger",
    techStack: ["Java", "Android SDK", "Firebase", "XML Layouts"],
    githubUrl: "https://github.com/AustinProfenius/Android-Projects-2023/tree/main/MyMessenger",
    featured: false,
    year: 2023,
    context: "Course Project",
    videoUrl: `${CDN_BASE}/videos/MYMessenger.mp4`,
    role: ["Android Developer"],
    timeline: "2023",
    overview: [
      "MYMessenger is a fully functional messaging app built natively for Android, featuring real-time message delivery through Firebase Realtime Database.",
      "Users can register, add contacts, send text messages, and receive push notifications for new messages.",
    ],
    keyFeatures: [
      { icon: "chat", label: "Real-Time Messaging" },
      { icon: "person_add", label: "Contact Management" },
      { icon: "notifications", label: "Push Notifications" },
      { icon: "lock", label: "Firebase Auth" },
    ],
    nextProject: "deal-or-no-deal",
  },
  {
    slug: "deal-or-no-deal",
    title: "Deal or No Deal",
    type: "android",
    description:
      "A recreation of the classic TV game show as a native Android application, featuring animated briefcase reveals, banker offers, and full game logic.",
    shortDescription: "Android game show recreation",
    techStack: ["Java", "Android SDK", "Custom Animations", "XML Layouts"],
    githubUrl: "https://github.com/AustinProfenius/Android-Projects-2023/tree/main/DealOrNoDeal",
    featured: false,
    year: 2023,
    context: "Course Project",
    videoUrl: `${CDN_BASE}/videos/DealOrNoDeal.mp4`,
    role: ["Android Developer"],
    timeline: "2023",
    overview: [
      "A faithful recreation of the Deal or No Deal game show for Android, implementing the full game flow from briefcase selection through banker negotiations.",
      "Features smooth animations for briefcase openings, dynamic banker offer calculations, and a polished UI matching the show's aesthetic.",
    ],
    keyFeatures: [
      { icon: "casino", label: "Full Game Logic" },
      { icon: "animation", label: "Smooth Animations" },
      { icon: "smart_toy", label: "AI Banker" },
      { icon: "emoji_events", label: "Score Tracking" },
    ],
    nextProject: "android-fitness-tracker",
  },
  {
    slug: "android-fitness-tracker",
    title: "Fitness Tracker (Android)",
    type: "android",
    description:
      "An Android fitness tracking application with Firebase Authentication, Firestore cloud storage, workout logging with exercises and sets, and real-time data sync.",
    shortDescription: "Android fitness tracker with Firebase",
    techStack: ["Java", "Android SDK", "Firebase Auth", "Firestore", "Material Design"],
    githubUrl: "https://github.com/AustinProfenius/Android-Projects-2023/tree/main/FitnessTracker5",
    featured: false,
    year: 2023,
    context: "Course Project",
    videoUrl: `${CDN_BASE}/videos/FitnessTracker5Demo.mp4`,
    role: ["Android Developer"],
    timeline: "2023",
    overview: [
      "A native Android fitness tracker that lets users register, log in, create workouts with custom exercises and sets, and view their workout history — all synced to the cloud via Firebase.",
      "Built with Java and the Android SDK using a single-activity, multi-fragment architecture with View Binding. Firebase Auth handles user registration and login, while Firestore provides real-time cloud storage with snapshot listeners for live updates.",
    ],
    keyFeatures: [
      { icon: "fitness_center", label: "Workout & Exercise Logging" },
      { icon: "lock", label: "Firebase Authentication" },
      { icon: "cloud", label: "Firestore Cloud Storage" },
      { icon: "sync", label: "Real-Time Data Sync" },
    ],
    nextProject: "fitness-tracker",
  },

  // ─── iOS PROJECTS ───────────────────────────────────────────────────────────
  {
    slug: "fitness-tracker",
    title: "Fitness Tracker",
    type: "ios",
    thumbnail: "/images/IOSFitnessTrackerThumb.png",
    description:
      "An iOS fitness tracking app built as a CodePath capstone project, featuring workout logging, Firebase authentication, and cloud-synced data storage with Firestore.",
    shortDescription: "iOS fitness tracking app",
    techStack: ["Swift", "UIKit", "Firebase Auth", "Firestore", "CocoaPods"],
    githubUrl: "https://github.com/austinprofenius/IOS101-Capstone-Final",
    featured: true,
    year: 2025,
    context: "CodePath iOS 101 Capstone",
    youtubeUrl: "https://youtu.be/znNXO2orHj0",
    role: ["iOS Developer"],
    timeline: "2024",
    overview: [
      "The Fitness Tracker capstone project is an iOS app for logging workouts and tracking exercise activity over time.",
      "Built with UIKit and Firebase for authentication and cloud-synced persistent storage via Firestore.",
    ],
    keyFeatures: [
      { icon: "fitness_center", label: "Workout Logging" },
      { icon: "lock", label: "Firebase Authentication" },
      { icon: "cloud", label: "Firestore Cloud Storage" },
      { icon: "dark_mode", label: "Dark Mode Support" },
    ],
    nextProject: "ios-task-manager",
  },
  {
    slug: "ios-task-manager",
    title: "Task Manager",
    type: "ios",
    thumbnail: "/images/ios-taskappThumb.png",
    description:
      "A clean task management app for iOS with categories, due dates, priority levels, and persistent local storage.",
    shortDescription: "iOS task management app",
    techStack: ["Swift", "UIKit", "UserDefaults"],
    githubUrl: "https://github.com/AustinProfenius/IOS101-Project-7-TaskApp",
    featured: true,
    year: 2025,
    context: "CodePath iOS 101",
    youtubeUrl: "https://youtube.com/shorts/2l3pXVMPvxc",
    role: ["iOS Developer"],
    timeline: "2024",
    overview: [
      "A straightforward task management app built with Swift and UIKit, featuring task creation, categorization, due date setting, and priority ordering.",
    ],
    keyFeatures: [
      { icon: "checklist", label: "Task Management" },
      { icon: "category", label: "Categories" },
      { icon: "event", label: "Due Dates" },
      { icon: "low_priority", label: "Priority Levels" },
    ],
    nextProject: "ios-tumblr-detail",
  },
  {
    slug: "ios-tumblr-detail",
    title: "Tumblr Feed – Detail View",
    type: "ios",
    thumbnail: "/images/iosTumblrDetailThumb.png",
    description:
      "An iOS app that replicates the Tumblr post detail view with rich media rendering, reblog chains, and smooth navigation transitions.",
    shortDescription: "Tumblr detail view clone",
    techStack: ["Swift", "UIKit", "URLSession", "Auto Layout"],
    githubUrl: "https://github.com/AustinProfenius/IOS101-project-6-tumblrDetail",
    featured: true,
    year: 2025,
    context: "CodePath iOS 101",
    youtubeUrl: "https://youtube.com/shorts/0uxTo2S5fE4",
    role: ["iOS Developer"],
    timeline: "2024",
    overview: [
      "Extends the Tumblr Feed project with a detail view screen, implementing navigation between the feed and individual post views with custom transitions.",
    ],
    keyFeatures: [
      { icon: "open_in_full", label: "Detail View" },
      { icon: "swipe", label: "Navigation" },
      { icon: "image", label: "Rich Media" },
      { icon: "format_quote", label: "Reblog Chains" },
    ],
    nextProject: "ios-tumblr-feed",
  },
  {
    slug: "ios-tumblr-feed",
    title: "Tumblr Feed",
    type: "ios",
    thumbnail: "/images/iosTumblrThumb.png",
    description:
      "An iOS app that fetches and displays Tumblr posts in a scrollable feed using the Tumblr API, with image caching and pull-to-refresh.",
    shortDescription: "Tumblr API feed reader",
    techStack: ["Swift", "UIKit", "URLSession", "Tumblr API"],
    githubUrl: "https://github.com/AustinProfenius/IOS101-Project-5",
    featured: true,
    year: 2025,
    context: "CodePath iOS 101",
    youtubeUrl: "https://youtube.com/shorts/tKZUXP6DZzo",
    role: ["iOS Developer"],
    timeline: "2024",
    overview: [
      "A Tumblr client app that fetches posts from the Tumblr API and renders them in a UITableView with image caching and infinite scroll.",
    ],
    keyFeatures: [
      { icon: "rss_feed", label: "API Integration" },
      { icon: "cached", label: "Image Caching" },
      { icon: "refresh", label: "Pull to Refresh" },
      { icon: "view_list", label: "Feed Layout" },
    ],
    nextProject: "ios-trivia-api",
  },
  {
    slug: "ios-trivia-api",
    title: "Trivia – API Edition",
    type: "ios",
    description:
      "An enhanced trivia game app that fetches questions from the Open Trivia Database API, featuring category selection, difficulty levels, and score tracking.",
    shortDescription: "API-powered trivia game",
    techStack: ["Swift", "UIKit", "URLSession", "Open Trivia DB API"],
    githubUrl: "https://github.com/AustinProfenius/IOS101-Project-4-Trivia",
    featured: true,
    year: 2025,
    context: "CodePath iOS 101",
    youtubeUrl: "https://youtube.com/shorts/Ms7s-CeynhA",
    role: ["iOS Developer"],
    timeline: "2024",
    overview: [
      "An upgraded version of the Trivia Game that pulls questions dynamically from the Open Trivia Database API, supporting multiple categories and difficulty levels.",
    ],
    keyFeatures: [
      { icon: "api", label: "Live API Trivia" },
      { icon: "category", label: "Category Select" },
      { icon: "tune", label: "Difficulty Levels" },
      { icon: "leaderboard", label: "Score Tracking" },
    ],
    nextProject: "ios-trivia",
  },
  {
    slug: "ios-trivia",
    title: "Trivia Game",
    type: "ios",
    description:
      "A multiple-choice trivia game for iOS with timed questions, streak bonuses, and a clean minimalist interface.",
    shortDescription: "iOS trivia game",
    techStack: ["Swift", "UIKit", "Auto Layout"],
    githubUrl: "https://github.com/AustinProfenius/Trivia-IOS",
    featured: true,
    year: 2025,
    context: "CodePath iOS 101",
    youtubeUrl: "https://youtube.com/shorts/z4tfHp_xmIM",
    role: ["iOS Developer"],
    timeline: "2024",
    overview: [
      "A classic trivia game app with locally stored questions, timed answers, streak tracking, and a clean minimalist UI built entirely with UIKit.",
    ],
    keyFeatures: [
      { icon: "quiz", label: "Trivia Questions" },
      { icon: "timer", label: "Timed Rounds" },
      { icon: "local_fire_department", label: "Streak Bonuses" },
      { icon: "emoji_events", label: "High Scores" },
    ],
    nextProject: "ios-wordle",
  },
  {
    slug: "ios-wordle",
    title: "Wordle",
    type: "ios",
    description:
      "A pixel-perfect iOS recreation of the viral word game Wordle, featuring the full game logic, keyboard color hints, and share-friendly result grids.",
    shortDescription: "iOS Wordle clone",
    techStack: ["Swift", "UIKit", "Custom Views", "Auto Layout"],
    githubUrl: "https://github.com/AustinProfenius/iOS-101_Project-2-Wordle",
    featured: true,
    year: 2025,
    context: "CodePath iOS 101",
    youtubeUrl: "https://www.youtube.com/watch?v=h9s_Bh-YFjc",
    role: ["iOS Developer"],
    timeline: "2024",
    overview: [
      "A faithful recreation of Wordle for iOS with custom-drawn letter tiles, animated reveals, keyboard color tracking, and shareable emoji result grids.",
    ],
    keyFeatures: [
      { icon: "abc", label: "Word Game Logic" },
      { icon: "keyboard", label: "Color Hints" },
      { icon: "animation", label: "Tile Animations" },
      { icon: "share", label: "Share Results" },
    ],
    nextProject: "skillsync",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
