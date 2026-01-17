"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Heading from "@tiptap/extension-heading";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import { useEffect, useRef, useState } from "react";

import Page from "../editor/page";

const PAGE_CONTENT_HEIGHT = 1056 - 96 * 2;

export default function Editor() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<number[][]>([]);

  const paginate = () => {
    if (!contentRef.current) return;

    const proseMirror = contentRef.current.querySelector(".ProseMirror");
    if (!proseMirror) return;

    const blocks = Array.from(proseMirror.children) as HTMLElement[];

    let currentHeight = 0;
    let currentPage: number[] = [];
    const result: number[][] = [];

    blocks.forEach((block, index) => {
      const height = block.getBoundingClientRect().height;

      if (
        currentHeight + height > PAGE_CONTENT_HEIGHT &&
        currentPage.length > 0
      ) {
        result.push(currentPage);
        currentPage = [index];
        currentHeight = height;
      } else {
        currentPage.push(index);
        currentHeight += height;
      }
    });

    if (currentPage.length > 0) {
      result.push(currentPage);
    }

    setPages(result);
    console.log(result);
    console.log(
      "Total blocks:",
      blocks.length,
      "Total height:",
      blocks.reduce((sum, b) => sum + b.getBoundingClientRect().height, 0)
    );
    console.log(
      "Block tags:",
      blocks.map((b) => b.tagName)
    );
  };

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        paragraph: {
          HTMLAttributes: {
            class: "paragraph",
          },
        },
      }),
      Heading.configure({ levels: [1, 2, 3] }),
    ],
    content: `
      <h1>Legal Document Title</h1>
      <p>This is a sample paragraph. Start typing your legal document here.</p>
    `,
    onUpdate: paginate,
  });

  useEffect(() => {
    if (!editor) return;
    paginate();
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="bg-gray-200 min-h-screen py-10 flex justify-center">
      <div
        className="relative"
        style={{
          width: "816px",
          margin: "0 auto",
          background:
            "repeating-linear-gradient(to bottom, #ffffff 0px, #ffffff 1056px, #e5e7eb 1056px, #e5e7eb 1080px)",
          boxShadow: "0 0 0 1px #d1d5db",
        }}
      >
        {/* 🔹 REAL EDITOR */}
        <div
          ref={contentRef}
          className="editor-content"
          style={{
            boxSizing: "border-box",
            paddingLeft: "96px",
            paddingRight: "96px",
            paddingTop: "96px",
            paddingBottom: "96px",
          }}
        >
          <EditorContent editor={editor} />
        </div>

        {/* 🔹 PAGE BREAK INDICATORS (ADD THIS HERE) */}
        <div className="pointer-events-none absolute top-0 left-0 right-0">
          {pages.slice(1).map((_, index) => (
            <div
              key={index}
              style={{
                position: "absolute",
                top: (index + 1) * 1056 - 12,
                width: "100%",
                height: "24px",
                background: "#e5e7eb",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
