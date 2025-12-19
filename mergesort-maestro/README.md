
# 🎓 MergeSort Maestro

An interactive, high-fidelity visualization of the **Merge Sort** algorithm designed for computer science students. This application goes beyond simple bar charts by visually separating sub-arrays during the "Divide" phase and highlighting exact code execution steps in real-time.

## ✨ Features

- **Layered Partition View**: See the array physically split into independent groups as the recursion goes deeper.
- **Synced Code Highlighting**: Watch the JavaScript implementation execute line-by-line in tandem with the visual blocks.
- **AI-Powered Tutor**: Integrates with **Google Gemini API** to provide context-aware explanations of why specific steps (like splitting or merging) are occurring.
- **Interactive Controls**: Step forward/backward through the execution, adjust simulation speed, and modify array size.
- **Educational Data**: Generates sequential numbers (1 to N) and shuffles them, making the sorting progress intuitive to follow.

## 🛠️ Tech Stack

- **Framework**: React 19
- **Styling**: Tailwind CSS
- **AI**: @google/genai (Gemini 3 Flash)
- **Icons/UI**: Custom SVG and Tailwind components

## 🚀 Getting Started

1. **Environment Variable**: This app requires a Google Gemini API Key. Ensure `process.env.API_KEY` is available in your environment.
2. **Installation**:
   ```bash
   npm install
   npm run dev
   ```
3. **Usage**:
   - Set the array size using the slider.
   - Click **Play** to start the automatic simulation.
   - Use **Step Forward/Backward** to analyze specific comparisons or merges.

## 🧠 Algorithm Specs

- **Time Complexity**: $O(n \log n)$ (Best, Average, and Worst case)
- **Space Complexity**: $O(n)$
- **Type**: Stable, Out-of-place, Divide and Conquer

---
*Built with ❤️ for Computer Science Educators.*
