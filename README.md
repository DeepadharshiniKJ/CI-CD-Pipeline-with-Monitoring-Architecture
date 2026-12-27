# NeuroNova — AI Creative Studio

A responsive, animated AI-themed website built with **Python Flask**, HTML, CSS, and JavaScript.

## Features
- Futuristic dark UI with animated glowing orb, orbit rings, floating cards, and responsive layouts.
- Flask backend in `app.py`.
- AI chat endpoint: `POST /api/generate`.
- Optional OpenAI-compatible API integration through environment variables.
- Demo mode works without an API key.
- API key is kept on the server and is never exposed in browser JavaScript.

## 1. Run locally

```bash
# Create and activate a virtual environment
python -m venv .venv

# Windows
.venv\Scripts\activate

# Linux / macOS
source .venv/bin/activate

# Install packages
pip install -r requirements.txt

# Start the website
python app.py
```

Open: http://127.0.0.1:5000

## 2. Enable live AI responses

Copy `.env.example` to `.env`, then add your API key and model settings. Install `python-dotenv` and add `from dotenv import load_dotenv; load_dotenv()` near the top of `app.py`, or export the variables in your terminal before starting Flask.

**Windows PowerShell**
```powershell
$env:OPENAI_API_KEY="your-real-key"
$env:OPENAI_MODEL="gpt-4o-mini"
python app.py
```

**Linux / macOS**
```bash
export OPENAI_API_KEY="your-real-key"
export OPENAI_MODEL="gpt-4o-mini"
python app.py
```

The default endpoint is the OpenAI-compatible `/v1/chat/completions` API. For another compatible provider, set `OPENAI_BASE_URL` and `OPENAI_MODEL` to the provider's documented values.

Never commit `.env`, API keys, or passwords to GitHub. The `.gitignore` file excludes `.env`.

## 3. Upload to GitHub

Create an empty repository on GitHub, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Build NeuroNova AI creative studio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/neuronova-ai-studio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## 4. Deploy on an EC2 Ubuntu instance (basic)

1. Install Python, pip, and Git.
2. Clone your GitHub repository.
3. Create a virtual environment and install `requirements.txt`.
4. Set the AI environment variables securely on the server.
5. Run with a production WSGI server such as Gunicorn behind Nginx. Do not expose Flask's development server directly to the public internet.

Example install:
```bash
sudo apt update
sudo apt install -y python3-venv python3-pip git
git clone YOUR_REPOSITORY_URL
cd neuronova-ai-studio
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
pip install gunicorn
gunicorn --bind 127.0.0.1:8000 app:app
```

Configure Nginx as a reverse proxy and allow only the required ports in the EC2 security group.

## Project structure

```text
neuronova-ai-studio/
├── app.py
├── requirements.txt
├── .env.example
├── .gitignore
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```

## Important
This project is delivered in demo mode until you configure a valid API key. API usage may incur charges depending on your provider and account. Do not publish your secret key.
