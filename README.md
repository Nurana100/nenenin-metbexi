# 🍲 Nənənin Mətbəxi

### Your personal AI cooking companion, inspired by the warmth of an Azerbaijani grandmother.

**Nənənin Mətbəxi** (Grandma's Kitchen) is a voice-powered AI cooking assistant that brings the feeling of cooking with an Azerbaijani grandmother into your browser.

Ask Nənə what to cook, follow recipes step by step, set cooking timers, share a photo of your ingredients, and manage your shopping list — all through a friendly conversational experience.

> *"Bu gün nə bişirək, balam?"* ❤️

---

##  Features

| Feature | Description |
|---|---|
| 🎙️ Voice interaction | Talk to Nənə using your microphone. |
| 💬 AI cooking assistant | Ask cooking questions and get personalized guidance powered by Gemini. |
| 🥘 Step-by-step recipes | Get ingredients, serving sizes, and guided cooking instructions. |
| ⏱️ Smart timers | Set timers for cooking steps and receive notifications when time is up. |
| 📸 Ingredient recognition | Share a photo of ingredients and ask what you can cook with them. |
| 🛒 Shopping list | Add ingredients, check items off, copy your list, and manage it easily. |
| 📖 Saved recipes | Save recipes and return to them later. |
| 🌍 Multiple languages | Choose from the available language options. |
| 🌙 Light and dark themes | Switch between visual themes. |
| 🔊 Read-aloud mode | Listen to Nənə's responses while cooking. |
| 🙌 Hands-free mode | Continue interacting without manually sending every message. |

## Preview

> Screenshots and a live demo will be added here.

<!-- Add screenshots to a screenshots/ directory and uncomment:
![Nənənin Mətbəxi interface](screenshots/home.png)
-->

## Tech Stack

- **Python** — backend application logic
- **Flask** — HTTP API and web server
- **Google Gemini API / Vertex AI** — AI-powered cooking conversations
- **Google Gen AI SDK** — communication with Gemini
- **HTML, CSS, JavaScript** — frontend interface
- **Web Speech API** — browser speech recognition and speech synthesis
- **Gunicorn** — production WSGI server
- **Docker** — containerized deployment

## Getting Started

Want to run Nənənin Mətbəxi locally? Follow these steps.

### Prerequisites

Before starting, make sure you have:

- Python 3.12 or newer
- Git
- A Google Cloud project with Vertex AI access enabled
- Google Cloud authentication configured for Vertex AI
- A supported browser and microphone for voice input

### 1. Clone the repository

```bash
git clone https://github.com/Nurana100/nenenin-metbexi.git
cd nenənin-metbexi
```

If your terminal does not handle the Azerbaijani directory spelling, use:

```bash
cd nenenin-metbexi
```

### 2. Create a virtual environment

**Windows:**

```bash
python -m venv .venv
.venv\Scripts\activate
```

**macOS / Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Google Cloud

Authenticate with Google Cloud:

```bash
gcloud auth application-default login
```

Set your project and location:

**Windows PowerShell:**

```powershell
$env:GOOGLE_CLOUD_PROJECT="YOUR_GOOGLE_CLOUD_PROJECT"
$env:GOOGLE_CLOUD_LOCATION="global"
```

**macOS / Linux:**

```bash
export GOOGLE_CLOUD_PROJECT="YOUR_GOOGLE_CLOUD_PROJECT"
export GOOGLE_CLOUD_LOCATION="global"
```

Make sure the Vertex AI API is enabled and your Google account has the necessary permissions.

The application also supports a custom model through the `MODEL` environment variable. Its default is `gemini-3-flash-preview`.

### 5. Run the application

```bash
python main.py
```

Open your browser at:

```text
http://localhost:8080
```

Allow microphone access when prompted to use voice interaction.

## 🍳 How to Use

1. Open the application in your browser.
2. Choose your preferred language.
3. Ask Nənə a cooking question by typing or using the microphone.
4. Request a recipe to receive ingredients and step-by-step instructions.
5. Follow the cooking steps, repeat instructions, or move between steps.
6. Use timers for cooking and resting periods.
7. Add ingredients to your shopping list or save recipes for later.
8. Upload a photo of your ingredients to get dish suggestions.

### Example prompts

```text
Mənimlə addım-addım plov bişir.
```

```text
What can I cook with eggs, tomatoes, and potatoes?
```

```text
Set a timer for 15 minutes.
```

```text
How can I make traditional Azerbaijani qutab?
```

## Project Structure

```text
nenenin-metbexi/
│
├── static/
│   ├── index.html       # Main web interface
│   ├── style.css        # Application styling
│   └── app.js           # Frontend interactions and voice features
│
├── main.py              # Flask backend and Gemini integration
├── requirements.txt     # Python dependencies
├── Dockerfile           # Container configuration
├── .gitignore           # Excluded files and credentials
└── README.md             # Project documentation
```

## Contributing

**Nənənin Mətbəxi is open to contributions!**

Whether you're a developer, designer, cooking enthusiast, or someone who simply wants to make the experience better, you're welcome to participate.

You can help by:

-  Reporting bugs and unexpected behavior.
-  Suggesting new features and improvements.
-  Improving the interface and user experience.
-  Improving translations and Azerbaijani language support.
-  Suggesting traditional Azerbaijani recipes and cooking knowledge.
-  Contributing code, tests, and documentation.

### How to contribute

**1. Fork the repository**

Click the **Fork** button at the top of this repository to create your own copy.

**2. Clone your fork**

```bash
git clone https://github.com/YOUR-USERNAME/nenenin-metbexi.git
cd nenenin-metbexi
```

**3. Create a branch**

Give your branch a descriptive name:

```bash
git checkout -b feature/your-feature-name
```

For example:

```bash
git checkout -b feature/recipe-categories
```

**4. Make your changes**

Implement your improvement, fix a bug, or add documentation.

**5. Commit your changes**

```bash
git add .
git commit -m "Add: your improvement description"
```

**6. Push your branch**

```bash
git push origin feature/your-feature-name
```

**7. Open a Pull Request**

Go to your fork on GitHub and select **Compare & pull request**.

Submit your Pull Request against the `main` branch of this repository. Explain what you changed and why.

I'll review contributions and work with contributors to improve the project.

### Contribution guidelines

- Keep changes focused and easy to review.
- Use descriptive commit messages and branch names.
- Test your changes before submitting a Pull Request.
- Do not commit API keys, credentials, or private configuration files.
- For significant changes, open an Issue first to discuss the idea.
- Be respectful and constructive in discussions and code reviews.

Not sure where to start? Check the repository's **Issues** tab for bugs and ideas that need attention.

## Security

Never commit Google Cloud credentials, API keys, service-account files, or other secrets.

If you discover a security vulnerability, please avoid publishing sensitive exploit details in a public Issue. Contact the repository owner privately.

## 🗺️ Roadmap

Ideas for future improvements:

- [ ] Expand Azerbaijani recipe coverage.
- [ ] Improve Azerbaijani speech recognition and pronunciation.
- [ ] Add recipe categories and search.
- [ ] Introduce a community recipe collection.
- [ ] Improve ingredient recognition from photos.
- [ ] Add more accessibility and language options.
- [ ] Expand automated tests and documentation.

Have an idea? Open an Issue or submit a Pull Request!

## Acknowledgements

Inspired by Azerbaijani home cooking, family traditions, and the warmth of a grandmother guiding you through a recipe.

Built with the idea that technology should make everyday experiences more human.

---

**Made with ❤️ and a little taste of home.**

[Repository](https://github.com/Nurana100/nenenin-metbexi) · [Report a Bug](https://github.com/Nurana100/nenenin-metbexi/issues) · [Suggest an Idea](https://github.com/Nurana100/nenenin-metbexi/issues)
