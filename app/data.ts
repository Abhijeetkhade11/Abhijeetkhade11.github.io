import { BrainCircuit, Code2, Database, Layers, Server, Terminal, ChartNoAxesCombined, Blocks, Video, Network, Users, ChartLine } from "lucide-react"

export const email = "abhijeetkhade1412@gmail.com"
export const resume = "https://drive.google.com/file/d/1nht6VpRLRRVp0vWrsNYWE-PN1JnEG3qE/view?usp=drive_link"
export const github = "https://github.com/Abhijeetkhade11"
export const linkedin = "https://www.linkedin.com/in/abhijeet-khade-1865b02b2"
export const leetcode = "https://leetcode.com/u/Abhijeet_Khade/"

export const education = [
  ["B.Tech in Computer Science Engineering", "Vidyalankar Institute of Technology, Mumbai", "Artificial Intelligence and Machine Learning · Graduation 2027", "9.83/10 CGPA"],
  ["Higher Secondary Certificate (12th)", "CHM College, Ulhasnagar", "Science · Physics, Chemistry, Mathematics", "87%"],
  ["Secondary School Certificate (10th)", "LAES English High School, Neral", "Head Boy", "95%"]
]

export const skills = [
  {icon: Code2, title:"Programming Languages", items:"Java, Python, SQL, JavaScript"},
  {icon: BrainCircuit, title:"Generative AI & Agentic AI", items:"LangChain, LangGraph, Retrieval-Augmented Generation (RAG), Large Language Models (LLMs), AI Agents and Multi-Agent Systems, Prompt Engineering, Embeddings and Vector Search, Model Context Protocol (MCP), Human-in-the-Loop (HITL), LLM APIs"},
  {icon: ChartNoAxesCombined, title:"Machine Learning & Data Science", items:"Machine Learning, Natural Language Processing, Exploratory Data Analysis, Pandas, NumPy, Hugging Face, Whisper, Predictive Analytics"},
  {icon: Layers, title:"Frontend Development", items:"React.js, Next.js (exploring), HTML5, CSS3, JavaScript, Tailwind CSS, Responsive Web Design"},
  {icon: Server, title:"Backend Development", items:"Python, FastAPI, Node.js, Express.js, REST APIs, Streamlit"},
  {icon: Database, title:"Databases & Vector Databases", items:"MongoDB, SQLite, ChromaDB, Pinecone"},
  {icon: Terminal, title:"Developer Tools", items:"Git, GitHub, VS Code, Postman, Jupyter Notebook, uv"},
  {icon: Blocks, title:"Computer Science Fundamentals", items:"Data Structures and Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks, Software Design Principles, Low-Level Design and System Design fundamentals"}
]

export const projects = [
  {
    icon: Video, title:"AI Video Assistant", type:"Generative AI · RAG",
    repo: github+"/AI_Video_Assistant",
    description:"Turn YouTube videos, meetings and local media into searchable transcripts, summaries and conversational answers.",
    problem:"Finding one decision in a long recording often means replaying the entire meeting.",
    solution:"The assistant transcribes speech, indexes the transcript and retrieves relevant passages to answer questions about the recording.",
    features:["YouTube URL and local audio or video processing","Whisper transcription for Hindi and Hinglish workflows","Summaries, key decisions, action items and open questions","Text chunking and embedding generation","Semantic search in ChromaDB and RAG-based chat"],
    stack:"Python, Whisper, LangChain, Groq API, Hugging Face Embeddings, ChromaDB, FastAPI, yt-dlp",
    flow:["Media","Whisper","Embeddings","ChromaDB","Chat"]
  },
  {
    icon: Network, title:"ResearchMind – Multi-Agent AI Research System", type:"Agentic AI",
    repo:github+"/MultiAgent_AI_Research_System",
    description:"Specialized agents research a topic, write a structured draft and review it for refinement.",
    problem:"Web research involves collecting sources, extracting relevant content and checking the resulting draft.",
    solution:"A research agent gathers material for a writer. A critic reviews the draft and feeds suggestions back to the writer.",
    features:["Automated web research with Tavily Search","Content extraction with BeautifulSoup","Research, writer and critic agents","Structured AI-generated content with review and refinement"],
    stack:"Python, LangChain, Tavily Search, BeautifulSoup, LLM APIs",
    flow:["Research","Write","Review","Refine"]
  },
  {
    icon: Users, title:"HireSense AI – AI Recruitment & Placement Platform", type:"Collaborative project",
    repo:"https://github.com/VengurlekarMayuresh/End-Game",
    description:"A collaborative platform for students to match skills to jobs, practice interviews and prepare for placements.",
    problem:"Students need a way to connect job requirements with targeted practice and actionable feedback.",
    solution:"Our team combined resume analysis, assessments and AI interview practice in one placement preparation workflow.",
    features:["Resume parsing and job description matching","Aptitude and coding assessments","AI-powered voice interview practice","Interview feedback and performance reports","Skill gap identification and learning recommendations"],
    stack:"React.js, Node.js, Express.js, MongoDB, Gemini API, Vapi, Zod",
    flow:["Resume","Match","Practice","Feedback"]
  },
  {
    icon: ChartLine, title:"Customer Churn Prediction", type:"Machine learning",
    repo:github+"/Customer_Churn_Prediction",
    description:"Explore customer behavior and estimate which customers may discontinue a service.",
    problem:"Customer records can contain patterns that signal a risk of cancellation.",
    solution:"The Flask application aligns customer inputs with the trained Random Forest model’s feature order and returns a prediction and probability.",
    features:["Data preprocessing and exploratory data analysis","Feature analysis and customer behavior insights","Churn prediction and model evaluation","Prediction endpoint at /api/predict"],
    stack:"Python, Flask, Pandas, NumPy, joblib, Random Forest",
    flow:["Data","Features","Model","Prediction"]
  }
]
