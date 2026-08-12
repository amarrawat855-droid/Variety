import 'dotenv/config';
import express from 'express';
import OpenAI from 'openai';

const app = express();
const port = process.env.PORT || 3000;

if (!process.env.OPENAI_API_KEY) {
  console.warn('OPENAI_API_KEY is not set. Create a .env file before starting Variety.');
}

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(express.json({ limit: '1mb' }));
app.use(express.static('.'));

app.post('/api/chat', async (req, res) => {
  try {
    const message = String(req.body?.message || '').trim();

    if (!message) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'OPENAI_API_KEY is not configured.' });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-5-mini',
      instructions: `You are Variety, a friendly AI assistant for students.
Answer clearly and accurately. Explain difficult ideas simply when useful.
You are not limited to a fixed knowledge base: answer the user's actual question.
If you are unsure about a fact, say so instead of inventing one.
Keep answers age-appropriate and educational.`,
      input: message
    });

    res.json({ answer: response.output_text || 'I could not generate an answer.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'The AI request failed.' });
  }
});

app.listen(port, () => {
  console.log(`Variety is running at http://localhost:${port}`);
});
