"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import type * as React from "react";
import { useEffect, useRef, useState } from "react";
import { codeToHtml } from "shiki";

interface CodeEditorProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  code: string;
  onChange: (code: string) => void;
  language: string;
  onLanguageChange?: (lang: string) => void;
  supportedLanguages?: string[];
  maxCharacters?: number;
}

export function CodeEditor({
  code,
  onChange,
  language,
  onLanguageChange,
  supportedLanguages = ["javascript", "typescript"],
  maxCharacters = 5000,
  className,
  ...props
}: CodeEditorProps) {
  const [html, setHtml] = useState<string>("");
  const shikiRef = useRef<HTMLDivElement>(null);
  const lineNumberRef = useRef<HTMLDivElement>(null);

  const sortedLanguages = [...supportedLanguages].sort();
  const isOverLimit = code.length > maxCharacters;

  useEffect(() => {
    let isMounted = true;

    async function highlight() {
      try {
        const result = await codeToHtml(code || " ", {
          lang: language,
          theme: "vesper",
        });
        if (isMounted) setHtml(result);
      } catch (error) {
        console.error("Shiki highlighting error:", error);
      }
    }

    highlight();

    return () => {
      isMounted = false;
    };
  }, [code, language]);

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    const { scrollTop, scrollLeft } = e.currentTarget;

    if (shikiRef.current) {
      shikiRef.current.scrollTop = scrollTop;
      shikiRef.current.scrollLeft = scrollLeft;
    }

    if (lineNumberRef.current) {
      lineNumberRef.current.scrollTop = scrollTop;
    }
  };

  const lines = code.split("\n");

  return (
    <div
      className={cn(
        "flex flex-col w-full h-[360px] border border-border-primary bg-bg-input rounded-none overflow-hidden shadow-[0_4px_0_rgba(0,0,0,0.25)] relative",
        className,
      )}
    >
      {/* Editor Header */}
      <div className="flex items-center gap-3 h-10 px-4 border-b border-border-primary bg-bg-surface shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-accent-red" />
          <div className="w-2.5 h-2.5 rounded-full bg-accent-amber" />
          <div className="w-2.5 h-2.5 rounded-full bg-accent-green" />
        </div>
        <div className="flex-1" />
        {onLanguageChange && (
          <div className="relative flex items-center group">
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="appearance-none bg-transparent pr-6 text-[12px] font-mono text-text-tertiary outline-none cursor-pointer hover:text-text-secondary transition-colors"
            >
              {sortedLanguages.map((lang) => (
                <option
                  key={lang}
                  value={lang}
                  className="bg-bg-elevated text-text-primary"
                >
                  {lang}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-0 w-3.5 h-3.5 text-text-tertiary pointer-events-none group-hover:text-text-secondary transition-colors" />
          </div>
        )}
      </div>

      {/* Editor Body */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Line Numbers */}
        <div
          ref={lineNumberRef}
          className="w-12 border-r border-border-primary bg-bg-surface flex flex-col items-end py-4 px-3 text-text-tertiary text-[13px] select-none shrink-0 font-mono overflow-hidden"
        >
          {lines.map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: physical lines
            <span key={i} className="leading-[1.5]">
              {i + 1}
            </span>
          ))}
        </div>

        {/* Code Area */}
        <div className="relative flex-1 overflow-hidden">
          {/* Layer 1: Shiki View - Hidden scrollbar but identical gutter */}
          <div
            ref={shikiRef}
            className="absolute inset-0 p-4 overflow-y-scroll text-[13px] font-mono pointer-events-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            aria-hidden="true"
          >
            <div
              // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki output is safe
              dangerouslySetInnerHTML={{ __html: html }}
              className="[&>pre]:!bg-transparent [&>pre]:!m-0 [&>pre]:!p-0 [&>pre]:leading-[1.5] [&>pre]:whitespace-pre"
            />
          </div>

          {/* Layer 2: Interactive Textarea - Visible scrollbar */}
          <textarea
            value={code}
            onChange={(e) => onChange(e.target.value)}
            onScroll={handleScroll}
            className="absolute inset-0 w-full h-full p-4 bg-transparent text-transparent caret-accent-green outline-none resize-none font-mono text-[13px] leading-[1.5] z-10 whitespace-pre overflow-y-scroll"
            spellCheck="false"
            maxLength={5000}
            {...props}
          />
        </div>
      </div>

      {/* Character Limit Indicator */}
      <div className="absolute bottom-4 right-4 z-20 pointer-events-none">
        <span
          className={cn(
            "font-mono text-[10px] px-2 py-1 bg-bg-surface/80 backdrop-blur-sm border border-border-primary tabular-nums",
            isOverLimit
              ? "text-accent-red border-accent-red/50"
              : "text-text-tertiary",
          )}
        >
          {code.length} / {maxCharacters}
        </span>
      </div>
    </div>
  );
}
