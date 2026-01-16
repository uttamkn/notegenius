# NoteCraft

## Problem statement

Students and professionals often capture notes as photos or PDFs, but turning those raw notes into usable study material (summaries, key terms, flashcards, and structured guides) is time-consuming and inconsistent.

## Objective

Build a simple web app where you can upload handwritten notes or PDFs and instantly get structured study material that is easier to review and learn from.

## Innovation / Use of AI tools

NoteCraft uses AI to automate the “from notes to learning” workflow:

- **Document understanding (OCR + transcription)**: Extracts text from uploaded images/PDFs.
- **Study material generation**: Uses Gemini to organize extracted text into a structured study guide (summaries, key points, and learning-friendly formatting).
- **Resource discovery (Serper.dev search)**: Finds relevant videos and web resources for the same topic, so you can explore beyond the generated guide.

## Run locally

- **Prerequisites**: Node.js
- **Steps**:
  1. Install dependencies: `npm install`
  2. Add required keys to `.env.local`
  3. Start the app: `npm run dev`
