# DevWorkspace

A web-based code snippet manager and AI prompt repository. It has an IDE-like editor, automatic AI tagging of code, and a public catalog of shared snippets.

**Live demo:** https://devworkspace-chi.vercel.app

![Editor](docs/editor.png)

| Public catalog | AI tagging |
| --- | --- |
| ![Catalog](docs/catalog.png) | ![AI tags](docs/ai-tags.png) |

## Features

- **Interactive code editor:** Monaco Editor (the engine behind VS Code) with syntax highlighting
- **AI auto-tagging:** the code is analysed on the server with the OpenAI API and context-aware tags are generated
- **Public catalog:** snippets are fetched on the server (SSR) from PostgreSQL
- **Security:** access to tables is controlled with Supabase Row Level Security (RLS) policies; the OpenAI key never reaches the browser

## Tech stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js 15 (App Router, Server Actions), React |
| Language | TypeScript |
| Database | Supabase (PostgreSQL, Row Level Security) |
| Editor | Monaco Editor |
| AI | OpenAI API |
| Styling | Tailwind CSS, Lucide Icons |
| Deployment | Vercel (CI/CD on every push) |

## Getting started

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/dartur0/devworkspace.git
   cd devworkspace
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_SUPABASE_ANON_KEY=your_supabase_anon_key
   OPENAI_API_KEY=your_openai_api_key
   ```

3. Start the dev server and open http://localhost:3000:

   ```bash
   npm run dev
   ```

## Database

Create a Supabase project and add a `snippets` table with Row Level Security enabled. Public snippets should be readable by everyone, while writes should be restricted by RLS policies. (Add your SQL schema to `supabase/schema.sql` and link it here.)

## Notes

- The demo uses the Supabase free tier. If the project has been idle, the first request can be slow.
- Never commit `.env.local`; the OpenAI key is used only in Server Actions.