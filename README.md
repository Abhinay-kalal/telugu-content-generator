# Telugu Content Generator 🖊️

A full-stack AI-powered application to generate, translate, and manage Telugu language content — built with React + TypeScript (Vite) on the frontend and Node.js + TypeScript on the backend.

---

## 🗂️ Project Structure

```
telugu-content-generator/
├── src/                   # Frontend source (React + TypeScript)
│   ├── components/        # Reusable UI components
│   ├── context/           # React context providers
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Page-level components
│   ├── services/          # API service layer
│   ├── types/             # TypeScript type definitions
│   └── utils/             # Utility functions
├── backend/               # Backend source (Node.js + TypeScript)
│   ├── src/               # Backend TypeScript source
│   └── .env.example       # Example environment variables
├── components/            # Shared/global components
├── lib/                   # Shared libraries
├── index.html             # Vite entry HTML
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── package.json           # Frontend dependencies
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### 1. Clone the repository
```bash
git clone https://github.com/Abhinay-kalal/telugu-content-generator.git
cd telugu-content-generator
```

### 2. Frontend Setup
```bash
npm install
npm run dev
```
The frontend will start at `http://localhost:5173`

### 3. Backend Setup
```bash
cd backend
cp .env.example .env
# Fill in your API keys in .env
npm install
npm run dev
```
The backend will start at `http://localhost:3000`

---

## ⚙️ Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in the required values:

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `HUGGINGFACE_API_KEY` | HuggingFace API key |
| `HUGGINGFACE_MODEL` | HuggingFace model name |
| `QWEN_API_KEY` | Qwen AI API key |
| `GOOGLE_TRANSLATE_API_KEY` | Google Translate API key |
| `JWT_SECRET` | JWT signing secret |
| `FRONTEND_URL` | Frontend base URL (for CORS) |

---

## 🧰 Tech Stack

### Frontend
- **React 18** + **TypeScript**
- **Vite** — fast dev server & bundler
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — animations
- **Lucide React** — icons
- **React Hook Form** + **Zod** — form validation
- **Axios** — HTTP client
- **jsPDF** — PDF export

### Backend
- **Node.js** + **TypeScript**
- **Supabase** — database & auth
- **HuggingFace / Qwen AI** — AI content generation
- **Google Translate API** — translation

---

## 📜 Scripts

### Frontend
| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Lint the code |

### Backend
| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript |
| `npm start` | Start production server |

---

## 📄 License

MIT License — feel free to use and modify.
