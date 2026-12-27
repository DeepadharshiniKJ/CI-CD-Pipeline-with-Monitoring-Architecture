import os
import requests
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Optional AI integration:
# Set OPENAI_API_KEY in your environment before running the app.
# The app still works in demo mode when no key is configured.
AI_API_KEY = os.getenv("OPENAI_API_KEY", "")
AI_BASE_URL = os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1")
AI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/generate", methods=["POST"])
def generate():
    data = request.get_json(silent=True) or {}
    prompt = (data.get("prompt") or "").strip()

    if not prompt:
        return jsonify({"error": "Please enter a question or idea."}), 400

    if not AI_API_KEY:
        return jsonify({
            "mode": "demo",
            "reply": (
                "Demo response: Start by breaking your idea into a clear goal, "
                "three small steps, and one measurable outcome. Your prompt was: "
                + prompt
            )
        })

    try:
        response = requests.post(
            f"{AI_BASE_URL.rstrip('/')}/chat/completions",
            headers={
                "Authorization": f"Bearer {AI_API_KEY}",
                "Content-Type": "application/json"
            },
            json={
                "model": AI_MODEL,
                "messages": [
                    {"role": "system", "content": "You are Nova, a concise, friendly AI creative assistant. Give practical, structured answers."},
                    {"role": "user", "content": prompt}
                ],
                "temperature": 0.7
            },
            timeout=45
        )
        response.raise_for_status()
        result = response.json()
        reply = result["choices"][0]["message"]["content"]
        return jsonify({"mode": "live", "reply": reply})
    except requests.RequestException:
        return jsonify({
            "error": "The AI service could not be reached. Check your API key, endpoint, model, and internet connection."
        }), 502
    except (KeyError, IndexError, ValueError):
        return jsonify({"error": "The AI service returned an unexpected response."}), 502


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5000")), debug=False)
