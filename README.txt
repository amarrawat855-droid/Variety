VARIETY — OpenAI-powered version

What changed
- Variety no longer uses the large fixed question/answer knowledge base.
- Questions are sent to an OpenAI model through a server-side API route.
- The API key is kept out of the browser.
- The chat UI stays in index.html.

Setup
1. Install Node.js.
2. Open a terminal in this folder.
3. Run:
   npm install
4. Copy .env.example to .env.
5. Put your OpenAI API key in .env:
   OPENAI_API_KEY=your_key_here
6. Start Variety:
   npm start
7. Open http://localhost:3000

IMPORTANT
Do not put your OpenAI API key directly inside index.html or any browser-side JavaScript.
Do not upload your .env file or commit it to Git.

The server uses the OpenAI Responses API and the model from OPENAI_MODEL.
