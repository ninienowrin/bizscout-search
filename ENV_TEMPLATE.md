# Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```bash
# OpenAI API Key (optional - for real AI search)
OPENAI_API_KEY=your_openai_api_key_here
```

## Notes
- The app works without the OpenAI key (uses smart search algorithm)
- For production AI search, add your OpenAI API key
- Never commit `.env.local` to version control

