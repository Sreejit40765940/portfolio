# Sreejith K S - Personal Portfolio

[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Sreejit40765940/portfolio)
[![Vercel Deployment](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-sreejit40765940s-projects.vercel.app/)
[![Powered By Gemini](https://img.shields.io/badge/AI_Powered-Gemini_Flash-8E75B2?style=for-the-badge&logo=googlebard&logoColor=white)](https://deepmind.google/technologies/gemini/)

Welcome to the personal portfolio of Sreejith K S! This repository contains a modern, responsive, and visually stunning portfolio website, complete with an integrated AI Assistant.

## Features

- **Modern UI/UX**: Built with a sleek dark-mode aesthetic, glassmorphism effects, and dynamic micro-animations.
- **AI Assistant**: A custom AI chat agent powered by Google's Gemini API, fine-tuned to answer questions specifically about Sreejith's professional background, experience, and education.
- **Fully Responsive**: Perfectly scaled layouts for both desktop and mobile devices.
- **Serverless Ready**: Configured to run flawlessly on Vercel using serverless python functions.

## Tech Stack

- **Frontend**: HTML5, Vanilla CSS (Tailwind classes compiled), and Vanilla JavaScript.
- **Backend/AI**: Python Serverless Function (`api/chat.py`)
- **LLM**: Google Gemini 1.5 Flash 

## How to Deploy (Vercel)

1. Import this repository into Vercel as a new project.
2. Leave the framework preset as the default.
3. **CRITICAL**: Before deploying, go to **Environment Variables** in Vercel.
4. Add a variable named `GEMINI_API_KEY` and paste your Gemini API key as the value.
5. Click **Deploy**!

## Local Development

To run this website locally on your machine with the AI agent enabled:

1. Open your terminal in the project directory.
2. Export your Gemini API key:
   `export GEMINI_API_KEY="your-api-key-here"`
3. Start the local server:
   `python3 server.py`
4. Open your browser to `http://localhost:8000`.

## Contact

- **Email**: sreejithks1997@gmail.com
- **LinkedIn**: [Sreejith K S](https://www.linkedin.com/in/sreejith-ks-9b19bb1b3/)
- **Instagram**: [@sreejithks_in](https://www.instagram.com/sreejithks_in/)
