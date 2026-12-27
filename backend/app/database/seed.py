from sqlalchemy.orm import Session
from app.models.models import (
    Certification,
    Experience,
    ProfileConfig,
    Project,
    Skill,
)


CERTIFICATIONS_DRIVE_LINK = (
    "https://drive.google.com/drive/folders/1izqhjM5cE3UkkPB9Ul8g8MvFZwVWpUuU?usp=sharing"
)

INITIAL_SKILLS = [
    # Programming
    {"name": "Python", "category": "Programming", "icon_name": "Code2", "description": "ML pipelines, FastAPI, and agent backends"},
    {"name": "SQL", "category": "Programming", "icon_name": "Database", "description": "Analytical queries and parameterized schemas"},
    {"name": "C++", "category": "Programming", "icon_name": "Terminal", "description": "Data structures and algorithmic problem solving"},
    {"name": "HTML", "category": "Programming", "icon_name": "Globe", "description": "Semantic markup for web interfaces"},
    # AI and Machine Learning
    {"name": "Machine Learning", "category": "AI and Machine Learning", "icon_name": "BrainCircuit", "description": "Supervised, unsupervised, and tabular modeling"},
    {"name": "Deep Learning", "category": "AI and Machine Learning", "icon_name": "Network", "description": "Neural networks and graph autoencoders"},
    {"name": "NLP", "category": "AI and Machine Learning", "icon_name": "MessageSquareCode", "description": "Text preprocessing, TF-IDF, and chunking"},
    {"name": "LLMs", "category": "AI and Machine Learning", "icon_name": "Sparkles", "description": "Grounded generation and structured API integration"},
    {"name": "Anomaly Detection", "category": "AI and Machine Learning", "icon_name": "ShieldAlert", "description": "Isolation Forest and reconstruction-error scoring"},
    {"name": "SHAP", "category": "AI and Machine Learning", "icon_name": "BarChart3", "description": "Local and global ML feature attributions"},
    {"name": "Model Evaluation", "category": "AI and Machine Learning", "icon_name": "CheckCircle2", "description": "ROC-AUC benchmarking and metric validation"},
    # Generative AI and Agentic AI
    {"name": "LangChain", "category": "Generative AI and Agentic AI", "icon_name": "Link", "description": "Document loaders, RAG chains, and memory"},
    {"name": "LangGraph", "category": "Generative AI and Agentic AI", "icon_name": "GitBranch", "description": "Stateful multi-agent graph orchestration"},
    {"name": "LangSmith", "category": "Generative AI and Agentic AI", "icon_name": "Activity", "description": "LLM tracing and prompt evaluation"},
    {"name": "Multi-Agent Systems", "category": "Generative AI and Agentic AI", "icon_name": "Workflow", "description": "Coordinator and specialist agent delegation"},
    {"name": "Tool Calling", "category": "Generative AI and Agentic AI", "icon_name": "Wrench", "description": "Typed function calls from LLMs"},
    {"name": "MCP", "category": "Generative AI and Agentic AI", "icon_name": "Server", "description": "JSON-RPC servers for tools and resources"},
    {"name": "RAG", "category": "Generative AI and Agentic AI", "icon_name": "SearchCode", "description": "FAISS, BM25, and TF-IDF retrieval"},
    {"name": "Prompt Engineering", "category": "Generative AI and Agentic AI", "icon_name": "TerminalSquare", "description": "Grounded system prompts and output constraints"},
    # Frameworks and Libraries
    {"name": "PyTorch", "category": "Frameworks and Libraries", "icon_name": "Flame", "description": "Tensors, neural networks, and training loops"},
    {"name": "TensorFlow", "category": "Frameworks and Libraries", "icon_name": "Layers", "description": "Neural network modeling and training"},
    {"name": "Scikit-learn", "category": "Frameworks and Libraries", "icon_name": "Cpu", "description": "Classifiers, Isolation Forest, and preprocessing"},
    {"name": "Pandas", "category": "Frameworks and Libraries", "icon_name": "Table", "description": "Dataframe cleaning, aggregation, and features"},
    {"name": "NumPy", "category": "Frameworks and Libraries", "icon_name": "Binary", "description": "Vectorized math and matrix operations"},
    {"name": "Matplotlib", "category": "Frameworks and Libraries", "icon_name": "LineChart", "description": "Scientific plots and exploratory charts"},
    {"name": "Seaborn", "category": "Frameworks and Libraries", "icon_name": "PieChart", "description": "Statistical distributions and correlation plots"},
    {"name": "Plotly", "category": "Frameworks and Libraries", "icon_name": "BarChart4", "description": "Interactive charts for web dashboards"},
    {"name": "Pydantic", "category": "Frameworks and Libraries", "icon_name": "ShieldCheck", "description": "Typed schema validation and serialization"},
    {"name": "SQLAlchemy", "category": "Frameworks and Libraries", "icon_name": "DatabaseBackup", "description": "Python ORM for PostgreSQL and SQLite"},
    # Backend Development
    {"name": "FastAPI", "category": "Backend Development", "icon_name": "Zap", "description": "Async Python APIs for ML serving"},
    {"name": "REST APIs", "category": "Backend Development", "icon_name": "Webhook", "description": "Validated HTTP endpoints and OpenAPI schemas"},
    {"name": "API Authentication", "category": "Backend Development", "icon_name": "KeyRound", "description": "API-key, JWT, and RBAC route protection"},
    {"name": "Database Integration", "category": "Backend Development", "icon_name": "HardDrive", "description": "Transactional storage and audit logging"},
    # Databases
    {"name": "PostgreSQL", "category": "Databases", "icon_name": "Database", "description": "Relational storage for logs and state"},
    {"name": "MongoDB", "category": "Databases", "icon_name": "FolderKanban", "description": "Document-based NoSQL data storage"},
    {"name": "MySQL", "category": "Databases", "icon_name": "Database", "description": "Relational schemas and structured SQL queries"},
    {"name": "SQLite", "category": "Databases", "icon_name": "FileSpreadsheet", "description": "Embedded SQLite storage for local apps"},
    # Cloud and MLOps
    {"name": "AWS", "category": "Cloud and MLOps", "icon_name": "Cloud", "description": "Cloud infrastructure and service deployment"},
    {"name": "Docker", "category": "Cloud and MLOps", "icon_name": "Container", "description": "Containerized services with Docker Compose"},
    {"name": "Kubernetes", "category": "Cloud and MLOps", "icon_name": "Boxes", "description": "Container orchestration and scaling"},
    {"name": "MLflow", "category": "Cloud and MLOps", "icon_name": "Activity", "description": "Experiment tracking and model registry"},
    {"name": "Prometheus", "category": "Cloud and MLOps", "icon_name": "Gauge", "description": "Application metrics and service monitoring"},
    {"name": "Git", "category": "Cloud and MLOps", "icon_name": "GitMerge", "description": "Version control and feature branching"},
    {"name": "GitHub", "category": "Cloud and MLOps", "icon_name": "Github", "description": "Code hosting and GitHub Actions CI"},
    # Analytics and Development Tools
    {"name": "Power BI", "category": "Analytics and Development Tools", "icon_name": "BarChart2", "description": "BI dashboards and KPI reporting"},
    {"name": "Excel", "category": "Analytics and Development Tools", "icon_name": "Sheet", "description": "Spreadsheets, pivots, and tabular analysis"},
    {"name": "Streamlit", "category": "Analytics and Development Tools", "icon_name": "LayoutDashboard", "description": "Interactive Python apps for ML demos"},
    {"name": "Jupyter Notebook", "category": "Analytics and Development Tools", "icon_name": "BookOpen", "description": "Exploratory analysis and model prototyping"},
    {"name": "VS Code", "category": "Analytics and Development Tools", "icon_name": "Code", "description": "Primary code editor for Python/TS"},
    {"name": "Google Colab", "category": "Analytics and Development Tools", "icon_name": "CloudCog", "description": "Hosted GPU notebooks for model training"},
]


INITIAL_PROJECTS = [
    {
        "slug": "clinical-risk-patient-outcome-intelligence-system",
        "title": "Clinical Risk & Patient Outcome Intelligence System",
        "subtitle": "ML / MLOps / Explainable AI (SHAP) / Agentic AI Platform",
        "category": "MLOps & Agentic AI",
        "short_description": (
            "To explain opaque readmission scores, benchmarked 30-day classifiers on 5,000 synthetic records "
            "using MLflow, SHAP, FastAPI, PostgreSQL, and Groq tools."
        ),
        "overview": (
            "Built a 30-day readmission predictor on 5,000 synthetic records (30 features) with validation and feature engineering. "
            "Benchmarked Logistic Regression, Random Forest, and Gradient Boosting by ROC-AUC in MLflow, added patient-level SHAP "
            "explanations, and served FastAPI routes, PostgreSQL audit logs, Prometheus metrics, and a Groq tool-calling agent."
        ),
        "problem_statement": (
            "Readmission classifiers often return opaque probabilities without patient-level feature explanations, audit logs, or cohort query tools."
        ),
        "proposed_solution": (
            "Trained ML pipelines compute readmission probabilities and SHAP attributions, while a Groq agent calls typed tools "
            "(predict, explain, high-risk, factors) so answers stay grounded in model outputs."
        ),
        "architecture_nodes": [
            {"id": "data", "label": "5,000-Record Synthetic Clinical Dataset", "sublabel": "30 Features • Validation & EDA", "layer": "Ingestion"},
            {"id": "fe", "label": "Feature Engineering & Preprocessing", "sublabel": "Imputation • Scaling • Encoding", "layer": "Pipeline"},
            {"id": "train", "label": "Multi-Model Benchmarking", "sublabel": "LogReg • Random Forest • GradBoost", "layer": "Modeling"},
            {"id": "mlflow", "label": "MLflow Registry & SHAP Engine", "sublabel": "ROC-AUC Selection • Feature Attribution", "layer": "Explainability & MLOps"},
            {"id": "fastapi", "label": "API-Key-Secured FastAPI Service", "sublabel": "REST Endpoints • Prometheus /metrics", "layer": "Serving"},
            {"id": "agent", "label": "Groq Tool-Calling Clinical Agent", "sublabel": "predict • explain • high_risk • factors", "layer": "Agentic Layer"},
            {"id": "db", "label": "PostgreSQL / SQLAlchemy Audit Log", "sublabel": "Prediction & Agent Event Persistence", "layer": "Storage"},
            {"id": "ui", "label": "Streamlit + Plotly Intelligence UI", "sublabel": "Cohort Analytics & Patient Explanations", "layer": "Interface"},
        ],
        "architecture_edges": [
            {"source": "data", "target": "fe", "label": "Validated Schema"},
            {"source": "fe", "target": "train", "label": "30 Engineered Features"},
            {"source": "train", "target": "mlflow", "label": "Best ROC-AUC Model"},
            {"source": "mlflow", "target": "fastapi", "label": "Model + SHAP Explainer"},
            {"source": "fastapi", "target": "agent", "label": "Structured Tools"},
            {"source": "fastapi", "target": "db", "label": "Audit Events"},
            {"source": "fastapi", "target": "ui", "label": "Predictions & Metrics"},
        ],
        "technical_workflow": [
            "Validates 5,000 synthetic patient records across 30 clinical features.",
            "Trains 3 classifiers and logs ROC-AUC runs to MLflow.",
            "Generates local patient SHAP values via serialized explainer.",
            "Serves API-key FastAPI routes, Postgres logs, and Groq tools.",
        ],
        "tech_stack": [
            "Python", "Scikit-learn", "SHAP", "MLflow", "FastAPI", "SQLAlchemy",
            "PostgreSQL", "Groq", "Streamlit", "Plotly", "Prometheus", "Docker", "Pytest"
        ],
        "key_features": [
            "Benchmarks Logistic Regression, Random Forest, and Gradient Boosting by ROC-AUC.",
            "Computes patient-level and global SHAP feature attributions.",
            "Groq tool-calling agent querying model predictions with offline fallback.",
            "Secured FastAPI endpoints, MLflow tracking, PostgreSQL logs, and Prometheus metrics.",
        ],
        "implementation_details": [
            "Grounded agent replies strictly in JSON from trained model tools.",
            "Added deterministic offline fallback when Groq API keys are unset.",
            "Supported SQLite locally and PostgreSQL via DATABASE_URL in Docker.",
        ],
        "challenges": [
            "Stopped numeric hallucinations by forcing risk calls through model tools.",
            "Reduced API latency by caching loaded model and SHAP explainer.",
        ],
        "future_improvements": [
            "Add rolling data and prediction drift monitoring.",
            "Add time-to-readmission survival modeling alongside binary classification.",
            "Add role-based access control and cohort export.",
        ],
        "github_url": "https://github.com/saurav526/Clinical-Risk-Patient-Outcome-Intelligence-System",
        "disclaimer": (
            "Demo Only: Uses 100% synthetic clinical data; not for medical diagnosis."
        ),
        "accent_color": "#8b5cf6",
        "featured": True,
        "display_order": 1,
    },
    {
        "slug": "opspilot-ai-incident-intelligence-copilot",
        "title": "OpsPilot AI — Incident Intelligence Copilot",
        "subtitle": "Anomaly Detection / TF-IDF Runbook RAG / Tool-Using Agent",
        "category": "AIOps & Incident RAG",
        "short_description": (
            "To speed outage triage, paired Isolation Forest anomalies on synthetic telemetry "
            "with TF-IDF runbook retrieval and a read-only FastAPI copilot."
        ),
        "overview": (
            "Built an incident copilot using Isolation Forest to flag synthetic telemetry anomalies and TF-IDF cosine similarity "
            "to surface matching runbooks. Exposes read-only investigation steps via FastAPI, Streamlit, SQLite audit logs, "
            "Pytest tests, and a deterministic no-LLM fallback."
        ),
        "problem_statement": (
            "During outages, engineers manually match noisy service metrics against scattered markdown runbooks before starting safe checks."
        ),
        "proposed_solution": (
            "Isolation Forest ranks anomalous telemetry intervals, TF-IDF matches troubleshooting runbooks, "
            "and an investigation agent drafts audited, read-only check steps."
        ),
        "architecture_nodes": [
            {"id": "telemetry", "label": "Service Telemetry Stream", "sublabel": "Latency • Error Rate • CPU • Throughput", "layer": "Telemetry"},
            {"id": "iforest", "label": "StandardScaler + Isolation Forest", "sublabel": "Unsupervised Anomaly Scoring", "layer": "Detection"},
            {"id": "runbooks", "label": "Operational Runbook Corpus", "sublabel": "TF-IDF Vectorizer + Cosine Similarity", "layer": "Retrieval (RAG)"},
            {"id": "agent", "label": "Incident Investigation Agent", "sublabel": "Groq LLM + Deterministic Local Fallback", "layer": "Agentic Orchestration"},
            {"id": "api", "label": "FastAPI REST Service", "sublabel": "/anomalies • /investigate • /audit/recent", "layer": "API Layer"},
            {"id": "sqlite", "label": "SQLite Audit Logger", "sublabel": "Immutable Investigation Trace", "layer": "Persistence"},
            {"id": "dashboard", "label": "Streamlit Ops Dashboard", "sublabel": "Anomaly Ranking & Interactive Copilot", "layer": "UI"},
        ],
        "architecture_edges": [
            {"source": "telemetry", "target": "iforest", "label": "Metric Vectors"},
            {"source": "iforest", "target": "agent", "label": "Top Anomalies"},
            {"source": "runbooks", "target": "agent", "label": "Top-K Runbooks"},
            {"source": "agent", "target": "api", "label": "Investigation Plan"},
            {"source": "api", "target": "sqlite", "label": "Audit Log Entry"},
            {"source": "api", "target": "dashboard", "label": "REST JSON"},
        ],
        "technical_workflow": [
            "Loads synthetic telemetry and scales features with StandardScaler.",
            "Scores service intervals using trained Isolation Forest.",
            "Retrieves matching runbooks via TF-IDF cosine similarity.",
            "Returns read-only FastAPI plans and logs queries to SQLite.",
        ],
        "tech_stack": [
            "Python", "Scikit-learn", "Isolation Forest", "TF-IDF", "FastAPI",
            "Streamlit", "SQLite", "Groq", "Pytest"
        ],
        "key_features": [
            "Isolation Forest scoring over multi-service synthetic telemetry metrics.",
            "TF-IDF cosine-similarity retrieval across markdown troubleshooting runbooks.",
            "Read-only diagnostic steps via Groq or deterministic local fallback.",
            "FastAPI endpoints, Streamlit UI, SQLite audit logs, and Pytest.",
        ],
        "implementation_details": [
            "Separated data, model, RAG, agent, DB, and UI modules.",
            "Included offline synthesis so pytest runs without external keys.",
        ],
        "challenges": [
            "Linked numeric anomalies to runbooks using structured service queries.",
            "Restricted output to read-only checks with SQLite audit trails.",
        ],
        "future_improvements": [
            "Add dense embeddings alongside TF-IDF runbook search.",
            "Add Slack/PagerDuty notifications with approval gates.",
        ],
        "github_url": "https://github.com/saurav526/OpsPilot_AI_Incident_Intelligence",
        "disclaimer": (
            "Uses synthetic service telemetry and executes strictly read-only investigation steps."
        ),
        "accent_color": "#06b6d4",
        "featured": True,
        "display_order": 2,
    },
    {
        "slug": "autonomous-cyber-defense-system",
        "title": "Autonomous Cyber Defense System",
        "subtitle": "Graph Neural Networks / Graph Autoencoder / Reinforcement Learning",
        "category": "Graph ML & Cyber AI",
        "short_description": (
            "To detect topological attacks in synthetic network flows, built a self-supervised "
            "graph autoencoder and RL response policy in Streamlit."
        ),
        "overview": (
            "Built a simulated cyber defense pipeline modeling synthetic network telemetry as host-flow graphs. "
            "Trained a self-supervised graph autoencoder to flag reconstruction-error outliers, paired with "
            "a reinforcement-learning policy choosing monitor, rate-limit, isolate, or block actions in Streamlit."
        ),
        "problem_statement": (
            "Packet-level rules miss coordinated lateral movement across connected network hosts."
        ),
        "proposed_solution": (
            "Builds host-flow graphs with neighborhood aggregation, flags high reconstruction errors "
            "via a graph autoencoder, and maps severity to graduated RL actions."
        ),
        "architecture_nodes": [
            {"id": "net", "label": "Synthetic Network Telemetry", "sublabel": "Flows • Packets • Node & Edge Attributes", "layer": "Simulation"},
            {"id": "graph", "label": "Graph Construction & Aggregation", "sublabel": "Normalized Neighborhood Representation", "layer": "Graph Layer"},
            {"id": "gae", "label": "Self-Supervised Graph Autoencoder", "sublabel": "Latent Encoding & Reconstruction", "layer": "Deep Learning"},
            {"id": "err", "label": "Reconstruction Error Thresholding", "sublabel": "Node & Edge Anomaly Scoring", "layer": "Detection"},
            {"id": "rl", "label": "Reinforcement Learning Policy", "sublabel": "Severity-Aware Action Selection", "layer": "Decision Engine"},
            {"id": "act", "label": "Graduated Defensive Response", "sublabel": "Monitor • Rate-Limit • Isolate • Block", "layer": "Response & UI"},
        ],
        "architecture_edges": [
            {"source": "net", "target": "graph", "label": "Host/Flow Topology"},
            {"source": "graph", "target": "gae", "label": "Aggregated Features"},
            {"source": "gae", "target": "err", "label": "Reconstruction Error"},
            {"source": "err", "target": "rl", "label": "Threat Severity State"},
            {"source": "rl", "target": "act", "label": "Optimal Defense Policy"},
        ],
        "technical_workflow": [
            "Generates synthetic normal traffic and injected attack flows.",
            "Aggregates normalized node and edge graph features.",
            "Flags hosts exceeding autoencoder reconstruction-error thresholds.",
            "Selects 4-tier RL actions in Streamlit with CSV export.",
        ],
        "tech_stack": [
            "Python", "Graph Neural Networks", "Autoencoders", "Reinforcement Learning", "Streamlit"
        ],
        "key_features": [
            "Synthetic host-flow graph telemetry with node and edge features.",
            "Self-supervised graph autoencoder detecting reconstruction-error anomalies.",
            "Reinforcement learning policy choosing monitor, rate-limit, isolate, or block.",
            "Interactive Streamlit simulator with telemetry charts and CSV export.",
        ],
        "implementation_details": [
            "Connected adjacency normalization, autoencoder scoring, and RL policy in Python.",
            "Added interactive threshold and policy controls in Streamlit.",
        ],
        "challenges": [
            "Reduced false lockouts using a 4-tier RL action scale.",
        ],
        "future_improvements": [
            "Test temporal graph networks on streaming packet flows.",
            "Benchmark on public intrusion sets like CIC-IDS.",
        ],
        "github_url": "https://github.com/saurav526/autonomous_cyber_defense",
        "disclaimer": (
            "Simulation Only: Uses synthetic network traffic and never modifies live infrastructure."
        ),
        "accent_color": "#a855f7",
        "featured": True,
        "display_order": 3,
    },
    {
        "slug": "ai-medical-chatbot",
        "title": "AI Medical Chatbot",
        "subtitle": "Generative AI / Retrieval-Augmented Generation (RAG) / FAISS",
        "category": "Generative AI & RAG",
        "short_description": (
            "To ground answers in medical reference documents, built a LangChain RAG chatbot "
            "with Hugging Face embeddings, FAISS, and memory."
        ),
        "overview": (
            "Built a multi-turn medical Q&A chatbot with LangChain and Hugging Face LLMs. "
            "Splits reference texts into semantic chunks, indexes embeddings in FAISS for "
            "cosine-similarity retrieval, and uses custom grounding prompts with conversational memory."
        ),
        "problem_statement": (
            "General LLMs can fabricate medical claims and drop context on follow-up questions."
        ),
        "proposed_solution": (
            "A LangChain RAG pipeline embeds semantic document chunks in FAISS, pairs top passages "
            "with chat memory, and constrains prompts to retrieved context."
        ),
        "architecture_nodes": [
            {"id": "docs", "label": "Medical Knowledge Documents", "sublabel": "Reference PDF / Text Corpus", "layer": "Knowledge Base"},
            {"id": "chunk", "label": "Document Ingestion & Semantic Chunking", "sublabel": "Context-Preserving Text Splits", "layer": "Preprocessing"},
            {"id": "embed", "label": "Hugging Face Vector Embeddings", "sublabel": "Dense Semantic Representations", "layer": "Embedding"},
            {"id": "faiss", "label": "FAISS Vector Database", "sublabel": "Cosine-Similarity Top-K Search", "layer": "Vector Store"},
            {"id": "memory", "label": "LangChain Conversational Memory", "sublabel": "Multi-Turn Context Window", "layer": "Orchestration"},
            {"id": "llm", "label": "Grounded LLM Answer Generation", "sublabel": "Custom Anti-Hallucination Prompts", "layer": "Generation"},
        ],
        "architecture_edges": [
            {"source": "docs", "target": "chunk", "label": "Raw Documents"},
            {"source": "chunk", "target": "embed", "label": "Semantic Chunks"},
            {"source": "embed", "target": "faiss", "label": "Dense Vectors"},
            {"source": "faiss", "target": "memory", "label": "Top-K Context"},
            {"source": "memory", "target": "llm", "label": "Prompt + History"},
        ],
        "technical_workflow": [
            "Loads reference documents into overlapping semantic text chunks.",
            "Encodes chunks and queries using Hugging Face embeddings.",
            "Retrieves top matching passages from FAISS via cosine similarity.",
            "Synthesizes multi-turn answers restricted to retrieved passages.",
        ],
        "tech_stack": [
            "Python", "LangChain", "FAISS", "Hugging Face", "Vector Embeddings", "Prompt Engineering"
        ],
        "key_features": [
            "Semantic chunking pipeline over reference medical PDFs and text.",
            "Dense embeddings built with Hugging Face models.",
            "FAISS top-k retrieval ranked by cosine similarity.",
            "LangChain conversational memory with grounded system prompts.",
        ],
        "implementation_details": [
            "Tuned chunk size and overlap to keep medical context intact.",
            "Restricted LLM system prompts strictly to retrieved FAISS context.",
        ],
        "challenges": [
            "Declined out-of-scope claims via strict prompts and similarity filtering.",
        ],
        "future_improvements": [
            "Add cross-encoder reranking and page citations.",
            "Measure context relevance and groundedness.",
        ],
        "github_url": "https://github.com/saurav526/GEN-AI-projects/tree/main/Medical_bot2.0",
        "disclaimer": (
            "Educational Demo Only: Not clinically validated or intended for medical diagnosis."
        ),
        "accent_color": "#10b981",
        "featured": True,
        "display_order": 4,
    },
    {
        "slug": "expense-tracker-mcp-server",
        "title": "Expense Tracker MCP Server",
        "subtitle": "Model Context Protocol (MCP) / FastMCP / LLM Tool Integration",
        "category": "MCP & Agent Tooling",
        "short_description": (
            "To stop LLM math errors on expenses, built a FastMCP and SQLite server "
            "exposing CRUD tools and a live categories resource."
        ),
        "overview": (
            "Built a FastMCP server allowing MCP clients to record, filter, and summarize expenses in SQLite. "
            "Exposes parameterized tools (add_expense, list_expenses, summarize) and a live categories JSON resource reloaded on each read."
        ),
        "problem_statement": (
            "LLMs cannot reliably sum or store expenses from chat text without deterministic database tools."
        ),
        "proposed_solution": (
            "Exposes typed FastMCP SQLite tools and a live expense://categories resource "
            "so compatible AI clients run exact CRUD and sum queries."
        ),
        "architecture_nodes": [
            {"id": "client", "label": "MCP-Compatible AI Client / Assistant", "sublabel": "Natural Language User Request", "layer": "Client Layer"},
            {"id": "fastmcp", "label": "FastMCP Protocol Server", "sublabel": "Tool & Resource Dispatch", "layer": "Protocol Layer"},
            {"id": "tools", "label": "Exposed MCP Tools (@mcp.tool)", "sublabel": "add_expense • list_expenses • summarize", "layer": "Tooling Layer"},
            {"id": "resource", "label": "Live MCP Resource", "sublabel": "expense://categories (categories.json)", "layer": "Resource Layer"},
            {"id": "sqlite", "label": "SQLite Transactional Engine", "sublabel": "Parameterized SQL & Auto Schema Init", "layer": "Persistence Layer"},
        ],
        "architecture_edges": [
            {"source": "client", "target": "fastmcp", "label": "MCP JSON-RPC"},
            {"source": "fastmcp", "target": "tools", "label": "Tool Invocation"},
            {"source": "fastmcp", "target": "resource", "label": "Resource Read"},
            {"source": "tools", "target": "sqlite", "label": "Parameterized SQL"},
        ],
        "technical_workflow": [
            "Initializes the SQLite expenses table automatically on startup.",
            "Exposes add_expense, list_expenses, and summarize via @mcp.tool().",
            "Executes parameterized SQL queries against SQLite.",
            "Serves updated categories.json on each resource read.",
        ],
        "tech_stack": [
            "Python", "FastMCP", "MCP", "SQLite", "uv"
        ],
        "key_features": [
            "FastMCP server with add_expense, list_expenses, and summarize tools.",
            "Inclusive date-range queries and category SUM aggregations.",
            "Live expense://categories resource reloaded without server restarts.",
            "SQLite persistence with automatic schema init and parameterized SQL.",
        ],
        "implementation_details": [
            "Uses SQLite context managers and placeholder parameters for every query.",
            "Managed dependencies and reproducible runs using uv.",
        ],
        "challenges": [
            "Avoided client restarts by reading categories.json dynamically per call.",
        ],
        "future_improvements": [
            "Add budget threshold alerts and recurring expenses.",
            "Add currency conversion and CSV export tools.",
        ],
        "github_url": "https://github.com/saurav526/expense-tracker-MCP-server",
        "disclaimer": None,
        "accent_color": "#3b82f6",
        "featured": True,
        "display_order": 5,
    },
]


INITIAL_CERTIFICATIONS = [
    {
        "title": "Generative AI and Large Language Models",
        "domain": "Generative AI & LLMs",
        "description": "LLMs, prompting, and RAG application patterns.",
        "verification_url": CERTIFICATIONS_DRIVE_LINK,
        "skills_covered": ["LLMs", "Generative AI", "Prompt Engineering", "RAG"],
        "display_order": 1,
    },
    {
        "title": "Neural Networks and Deep Learning",
        "domain": "Deep Learning",
        "description": "Neural network architectures, backpropagation, and optimization.",
        "verification_url": CERTIFICATIONS_DRIVE_LINK,
        "skills_covered": ["Deep Learning", "Neural Networks", "PyTorch", "TensorFlow"],
        "display_order": 2,
    },
    {
        "title": "Machine Learning Professional Certification",
        "domain": "Machine Learning Engineering",
        "description": "Supervised pipelines, tuning, and model evaluation.",
        "verification_url": CERTIFICATIONS_DRIVE_LINK,
        "skills_covered": ["Machine Learning", "Model Evaluation", "Feature Engineering", "Scikit-learn"],
        "display_order": 3,
    },
    {
        "title": "Machine Learning with Python",
        "domain": "Applied Machine Learning",
        "description": "Classification, regression, clustering, and Scikit-learn.",
        "verification_url": CERTIFICATIONS_DRIVE_LINK,
        "skills_covered": ["Python", "Scikit-learn", "Pandas", "NumPy"],
        "display_order": 4,
    },
    {
        "title": "Introduction to Artificial Intelligence",
        "domain": "Artificial Intelligence Fundamentals",
        "description": "Search, reasoning, and core AI concepts.",
        "verification_url": CERTIFICATIONS_DRIVE_LINK,
        "skills_covered": ["Artificial Intelligence", "ML Foundations", "Problem Solving"],
        "display_order": 5,
    },
    {
        "title": "Power BI for Data Visualization",
        "domain": "Data Analytics & Visualization",
        "description": "Power BI dashboards, modeling, and KPIs.",
        "verification_url": CERTIFICATIONS_DRIVE_LINK,
        "skills_covered": ["Power BI", "Data Visualization", "Data Analysis"],
        "display_order": 6,
    },
]


def seed_database(db: Session) -> None:
    profile = db.query(ProfileConfig).first()
    if not profile:
        profile = ProfileConfig(
            name="Saurav Kumar",
            professional_identity="AI Engineer | Data Scientist",
            headline="Engineering Intelligence. Building Systems That Think.",
            subheadline=(
                "I build machine learning, RAG, and agentic AI systems from data to FastAPI deployment."
            ),
            bio=(
                "B.Tech Data Science & AI student (2024–2028) at MIT ADT University, Pune. "
                "I build machine learning models, RAG pipelines, LangGraph multi-agent workflows, "
                "and MCP tool servers."
            ),
            location="Pune, Maharashtra, India",
            email="sauravtiwari2712005@gmail.com",
            phone="+91 9508578285",
            linkedin_url="https://www.linkedin.com/in/saurav-kumar-a90827323/",
            github_url="https://github.com/saurav526",
            education_degree="Bachelor of Technology (B.Tech)",
            education_institution="MIT ADT University, Loni Kalbhor, Pune",
            education_duration="2024 – 2028",
            education_focus="Data Science and Artificial Intelligence",
            availability_status="Open to AI Engineering & Data Science internships",
            availability_active=True,
            certifications_drive_url=CERTIFICATIONS_DRIVE_LINK,
        )
        db.add(profile)

    if db.query(Skill).count() == 0:
        for idx, item in enumerate(INITIAL_SKILLS, start=1):
            db.add(
                Skill(
                    name=item["name"],
                    category=item["category"],
                    icon_name=item["icon_name"],
                    description=item["description"],
                    featured=True,
                    display_order=idx,
                )
            )

    if db.query(Experience).count() == 0:
        db.add(
            Experience(
                role="Data Science Intern",
                organization="EduSkills Foundation",
                collaboration="In collaboration with AICTE and Siemens",
                duration="April 2026 – June 2026",
                mode="10-Week Virtual Internship",
                summary=(
                    "Completed a 10-week AICTE and Siemens virtual program in data engineering and applied ML."
                ),
                highlights=[
                    "Cleaned datasets and built feature pipelines using Python, Pandas, and NumPy.",
                    "Trained and benchmarked supervised ML models using validation metrics.",
                ],
                skills_applied=[
                    "Data Engineering Fundamentals",
                    "Machine Learning",
                    "Applied AI",
                    "Python",
                    "Pandas",
                    "NumPy",
                    "Data Preprocessing",
                    "Feature Engineering",
                    "Model Evaluation",
                ],
                certificate_url=CERTIFICATIONS_DRIVE_LINK,
            )
        )

    if db.query(Project).count() == 0:
        for proj in INITIAL_PROJECTS:
            db.add(Project(**proj))

    if db.query(Certification).count() == 0:
        for cert in INITIAL_CERTIFICATIONS:
            db.add(Certification(**cert))

    db.commit()
