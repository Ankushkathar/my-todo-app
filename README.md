# ⚡ Taskflow - Premium React Todo Planner

Taskflow is a clean, modern, and high-performance React-based Todo & productivity application designed with rich dark-mode aesthetics, smooth micro-animations, and glassmorphism UI components.

## 🚀 Features

- **Categorized Tasks**: Assign tasks to default categories (Work, Personal, Shopping, Health, Finance, etc.) to keep your thoughts organized.
- **Urgency Priorities**: Color-coded badges for High, Medium, and Low priorities to focus on what matters most.
- **Dynamic Stats Board**: A real-time overall progress percentage tracker and dynamic bar graph dashboard showcasing total, pending, and completed tasks.
- **Search & Filters**: Instantly locate tasks with fuzzy text search, filter by completion status, or sort by due date, priority level, and creation date.
- **Overdue Indicator**: Tasks past their due dates are styled with an animated alert warning to remind you of pending deadlines.
- **Local Storage Persistence**: Your data is saved locally in your browser's local storage so it survives page reloads.
- **Interactive UI**: Custom animated checkboxes, focus rings, delete actions, and responsive grid layouts built from scratch using custom Vanilla CSS.

---

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) (via Vite)
- **Styling**: Vanilla CSS (Custom HSL System with backdrop filter blurs)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📂 Project Structure

```text
├── index.html            # Root HTML file loading Google Fonts
├── package.json          # Dependency configurations & scripts
├── vite.config.js        # Vite compilation configuration
├── README.md             # Project documentation
└── src/
    ├── main.jsx          # React app entry bootstrap
    ├── App.jsx           # Core Todo App component and state logic
    └── index.css         # Custom responsive dark-mode styling system
```

---

## 🚀 Getting Started

To run this application locally, follow these steps:

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v16 or higher) and `npm` installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ankushkathar/my-todo-app.git
   cd my-todo-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📄 License

This project is licensed under the MIT License.
