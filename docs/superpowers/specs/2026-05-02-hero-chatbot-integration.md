# Spec: Hero Chatbot Integration with Groq AI

## Overview
This specification describes the integration of an AI-powered chatbot into the Hero section of the Ez_Group landing page. The chatbot will be triggered by a user interaction with the Sun Mascot and will replace the main "DUO TECH" logo with an immersive, glassmorphic chat interface powered by Groq's Llama 3.3 70B model.

## User Experience (UX)
1. **Trigger**: User clicks the "click vào đây" link in the Sun Mascot's speech bubble.
2. **Transition**:
   - The "DUO TECH" heading splits and fades out (DUO slides left, TECH slides right).
   - The Sun Mascot does a small "jump" animation.
   - A semi-transparent Glassmorphism chat window scales up in the center of the hero section.
3. **Interaction**:
   - User types a message into a glowing input field.
   - AI response streams in real-time with a typing effect.
   - User can close the chat to return to the logo view.

## Technical Architecture

### 1. Components
- `HeroMain.tsx`: Main container that manages the `isChatMode` state and handles the logo/chat transition.
- `FooterSunMascot.tsx`: Updated to accept an `onChatOpen` callback.
- `ChatWidget.tsx`: A new component (or updated existing one) that handles the chat UI and communication with the API.

### 2. Backend (Next.js API Route)
- `src/app/api/chat/route.ts`:
  - Receives the user message.
  - Calls the Groq API using the provided API key (stored in `.env`).
  - Model: `llama-3.3-70b-versatile`.
  - System Prompt: "You are the AI Assistant for Duo Tech Company. You provide information about web development, AI automation, and pricing. Be professional, helpful, and concise."

### 3. State Management
- Local state in `HeroMain.tsx` using `useState`.
- Optional: Use a simple event emitter or context if deep state sharing is needed, but local props should suffice for this scope.

### 4. Animations
- **Framer Motion**:
  - `AnimatePresence` to handle the mounting/unmounting of logo vs. chat.
  - `layoutId` for smooth transitions if applicable.
  - Custom spring transitions for the "split" effect.

## Implementation Plan
1. Update `.env` with the Groq API Key.
2. Create the `/api/chat` route.
3. Refactor `HeroMain.tsx` to handle the transition state.
4. Update `FooterSunMascot.tsx` to trigger the state change.
5. Build the `ChatWidget.tsx` component with Glassmorphic styling.
6. Verify the end-to-end flow.

## Success Criteria
- [ ] Smooth transition animation with no layout shift.
- [ ] Chatbox correctly replaces the central logo.
- [ ] AI responses are received from Groq and streamed to the UI.
- [ ] Clicking the "click vào đây" link successfully triggers the entire flow.
