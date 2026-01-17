# LegalBridge
# 📄 Tiptap Document Pagination Editor

A **Tiptap-based rich text editor** with **real-time visual pagination**, designed to show users exactly how their legal documents will appear when printed — similar to Google Docs or Microsoft Word.

This project demonstrates handling **content measurement challenges**, **pagination logic**, and **production-safe editor design**.

---

## 🚀 Features

- Real-time visual page breaks
- Letter-size pages with 1-inch margins
- Google Docs–style page boundaries
- Stable cursor & undo behavior
- Print-ready layout with WYSIWYG parity
- Supports headings, paragraphs, lists, and tables

---

## 🛠️ Tech Stack

- **Frontend:** Next.js (App Router), React
- **Editor:** Tiptap (ProseMirror)
- **Styling:** Tailwind CSS
- **Pagination:** DOM measurement + visual overlays

---

## 📦 Setup Instructions

### Prerequisites
- Node.js ≥ 18
- npm or yarn

### Installation

```bash
git clone <your-repository-url>
cd tiptap-pagination-editor
npm install
npm run dev
```
## ▶️ After Running the Project

Once the project is running, you will see:

- A centered document editor on a gray canvas  
- Pages styled to match **Letter size (8.5 × 11 inches)**  
- Visible page boundaries as you type  

---

### How Pagination Works in the UI

1. Start typing in the editor.
2. As content grows and exceeds one page:
   - A **visual page break** appears automatically.
   - Content continues onto the next page.
3. Editing earlier content causes:
   - Automatic reflow of content
   - Page breaks to move dynamically

The document remains **one continuous editor**, while page breaks are **visual indicators only**.

---

## 🧠 Pagination Approach

### High-Level Design

- The editor uses a **single continuous Tiptap (ProseMirror) document**
- Pagination is **visual**, not structural
- Page boundaries are calculated using **real DOM measurements**

This design preserves:

- Cursor stability  
- Undo/redo history  
- Natural text editing behavior  

---


