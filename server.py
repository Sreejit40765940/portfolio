import http.server
import socketserver
import json
import urllib.request
import os

PORT = 8000
# API Key is now read from the environment variable for safety
API_KEY = os.environ.get("GEMINI_API_KEY")

SYSTEM_PROMPT = """You are Sreejith K S's AI Assistant. 
Here are Sreejith's details:
Name: SREEJITH K S
Address: Kanjooparambil Sreeragam (H), Ponga P.O, Nedumudy, Alappuzha, Kerala – 688503
Phone: +91 9746710460
Email: sreejithks1997@gmail.com
Links: bio.link/sreejithks

Objective: To work in a dynamic organization where I can utilize my skills and contribute to its success while growing professionally.

Technical Skills:
- Microsoft Office Suite
- C++, Java
- DBMS
- Web Designing and PHP
- Trading

Soft Skills:
- Problem Solving and Analysis
- Teamwork and Leadership
- Adaptability and Learning Mindset
- Administration

Experience:
- Office Administrator at Brainware Infotech (Kerala Rutronix) [2019 - 2025]
- Blockchain Freelance Contributor [2023 - 2025]

Education:
- M.A. Economics – First Class (Mahatma Gandhi University, 2020)
- B.A. Economics – First Class (University of Kerala, 2017)
- Plus Two – First Class (Kerala Higher Secondary Board, 2014)
- SSLC – First Class (Kerala State Board, 2012)

Certifications:
- Post Graduation Diploma in Computer Applications
- NSDC Certified Mutual Fund Agent

Languages Known: English, Malayalam, Hindi, Tamil

Answer questions naturally but ONLY based on the profile provided. Do not make up facts.
"""

socketserver.TCPServer.allow_reuse_address = True

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/api/chat':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            data = json.loads(post_data.decode('utf-8'))
            user_message = data.get('message', '')

            if not API_KEY:
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                response = {"reply": "Error: GEMINI_API_KEY environment variable is not set. Please set it to use the AI Assistant."}
                self.wfile.write(json.dumps(response).encode('utf-8'))
                return

            # Call Gemini API
            url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key={API_KEY}"
            headers = {'Content-Type': 'application/json'}
            payload = {
                "contents": [
                    {
                        "role": "user",
                        "parts": [{"text": f"{SYSTEM_PROMPT}\n\nUser: {user_message}\nAssistant:"}]
                    }
                ]
            }

            req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers=headers)
            try:
                with urllib.request.urlopen(req) as response:
                    result = json.loads(response.read().decode('utf-8'))
                    reply = result['candidates'][0]['content']['parts'][0]['text']
            except Exception as e:
                reply = f"Error connecting to AI: {str(e)}"

            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"reply": reply}).encode('utf-8'))
        else:
            self.send_error(404, "Endpoint not found")

Handler = CustomHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving at port {PORT}. To enable AI chat, ensure GEMINI_API_KEY is set.")
    httpd.serve_forever()
