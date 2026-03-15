"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import * as React from "react";
import { useEffect, useState, useRef } from "react";
import { codeToHtml } from "shiki";

interface CodeEditorProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  code: string;
  onChange: (code: string) => void;
  language: string;
  onLanguageChange?: (lang: string) => void;
  supportedLanguages?: string[];
}

export function CodeEditor({
  code,
  onChange,
  language,
  onLanguageChange,
  supportedLanguages = ["javascript", "typescript"],
  className,
  ...props
}: CodeEditorProps) {
  const [html, setHtml] = useState<string>("");
  const shikiRef = useRef<HTMLDivElement>(null);

  // Sort languages alphabetically for better UX
  const sortedLanguages = [...supportedLanguages].sort();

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
    if (shikiRef.current) {
      shikiRef.current.scrollTop = e.currentTarget.scrollTop;
      shikiRef.current.scrollLeft = e.currentTarget.scrollLeft;
    }
  };

  const lines = code.split("\n");

  return (
    <div
      className={cn(
        "flex flex-col w-full h-[360px] border border-border-primary bg-bg-input rounded-none overflow-hidden shadow-[0_4px_0_rgba(0,0,0,0.25)]",
        className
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
        <div className="w-12 border-r border-border-primary bg-bg-surface flex flex-col items-end py-4 px-3 text-text-tertiary text-[13px] select-none shrink-0 font-mono overflow-hidden">
          <div
            className="flex flex-col transform"
            style={{
              transform: `translateY(-${shikiRef.current?.scrollTop || 0}px)`,
            }}
          >
            {lines.map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: indices represent physical lines
              <span key={i} className="leading-[1.5]">
                {i + 1}
              </span>
            ))}
          </div>
        </div>

        {/* Code Area */}
        <div className="relative flex-1 overflow-hidden">
          <div
            ref={shikiRef}
            className="absolute inset-0 p-4 overflow-hidden text-[13px] font-mono pointer-events-none"
            aria-hidden="true"
          >
            <div
              // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki generates safe DOM
              dangerouslySetInnerHTML={{ __html: html }}
              className="[&>pre]:!bg-transparent [&>pre]:!m-0 [&>pre]:!p-0 [&>pre]:leading-[1.5]"
            />
          </div>

          <textarea
            value={code}
            onChange={(e) => onChange(e.target.value)}
            onScroll={handleScroll}
            className="absolute inset-0 w-full h-full p-4 bg-transparent text-transparent caret-accent-green outline-none resize-none font-mono text-[13px] leading-[1.5] z-10 whitespace-pre"
            spellCheck="false"
            maxLength={5000}
            {...props}
          />
        </div>
      </div>
    </div>
  );
}
