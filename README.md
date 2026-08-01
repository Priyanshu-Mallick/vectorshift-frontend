# VectorShift Pipeline Frontend

A visual node-based pipeline builder built with React, ReactFlow, Zustand, and Tailwind CSS.

## 🚀 Features

- **BaseNode Abstraction**: Extensible single-source-of-truth node component wrapper.
- **9 Node Types**:
  - `Input` & `Output` nodes
  - `LLM` node
  - `Text` node with dynamic variable parsing & auto-resizing
  - `API Request` node
  - `Note` node
  - `Transform` node
  - `Filter` node
  - `Math` node
- **Dynamic Text Node Logic**:
  - Real-time auto-resizing as user types.
  - Dynamically creates left-side target handles for JavaScript variables wrapped in `{{ variable }}`.
- **Responsive Mobile UX**:
  - Collapsible slide-over drawer navigation for mobile screens.
  - Tap-to-add node support for touch devices.
- **Node Deletion**: Header delete buttons and keyboard shortcut support (`Backspace` / `Delete`).
- **Tailwind CSS Styling**: Modern dark theme design system.

---

## 💻 Local Setup & Execution

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

App opens at `http://localhost:3000`.

---

## 🔧 Environment Variables

Copy `.env.example` to `.env.local`:

```bash
REACT_APP_API_URL=http://localhost:8000
```

---

## 🌐 Production Deployment (Vercel)

1. Import this repository into **[Vercel](https://vercel.com)**.
2. Framework Preset: `Create React App`.
3. Add Environment Variable:
   - `REACT_APP_API_URL` = `https://your-backend.onrender.com`
4. Click **Deploy**.
