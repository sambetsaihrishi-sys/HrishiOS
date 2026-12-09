"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import type { KeyboardEvent } from "react";

import {
  Terminal,
  RotateCcw,
  Maximize2,
  Minimize2,
  Copy,
  Check,
} from "lucide-react";

import {
  availableCommands,
  executeCommand,
} from "./commands";

interface TerminalEntry {
  command: string;
  output: string;
  type: "success" | "error" | "info";
}

const initialMessage = `
Welcome to HrishiOS Web Terminal v1.0.0

Interactive AI Engineering Portfolio

Type 'help' to explore available commands.
Type 'neofetch' to view system information.

────────────────────────────────────────────
`.trim();

export default function DeveloperTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [maximized, setMaximized] = useState(false);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop =
        outputRef.current.scrollHeight;
    }
  }, [entries]);

  function resetTerminal() {
    setEntries([]);
    setInput("");
    setHistoryIndex(-1);

    inputRef.current?.focus();
  }

  function runCommand(rawInput: string) {
    const command = rawInput.trim();

    if (!command) {
      return;
    }

    const updatedHistory = [...history, command];

    setHistory(updatedHistory);
    setHistoryIndex(-1);
    setInput("");

    const result = executeCommand(
      command,
      updatedHistory
    );

    if (result.action === "clear") {
      setEntries([]);
      return;
    }

    setEntries((previous) => [
      ...previous,
      {
        command,
        output: result.output,
        type: result.type,
      },
    ]);

    if (
      result.action === "navigate" &&
      result.target
    ) {
      window.open(
        result.target,
        "_blank",
        "noopener,noreferrer"
      );
    }

    if (
      result.action === "download" &&
      result.target
    ) {
      const link = document.createElement("a");

      link.href = result.target;
      link.download = "Sambet_Sai_Hrishi_Resume.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();
    }

    inputRef.current?.focus();
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Enter") {
      event.preventDefault();
      runCommand(input);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (!history.length) {
        return;
      }

      const nextIndex =
        historyIndex === -1
          ? history.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === -1) {
        return;
      }

      const nextIndex = historyIndex + 1;

      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }

    if (event.key === "Tab" && input.trim()) {
      const matches = availableCommands.filter(
        (command) =>
          command.startsWith(input.toLowerCase())
      );

      if (matches.length > 0) {
        event.preventDefault();
      }

      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        setEntries((previous) => [
          ...previous,
          {
            command: input,
            output: matches.join("    "),
            type: "info",
          },
        ]);
      }
    }

    if (
      event.ctrlKey &&
      event.key.toLowerCase() === "l"
    ) {
      event.preventDefault();
      setEntries([]);
    }
  }

  async function copyTerminal() {
    const content = entries
      .map(
        (entry) =>
          `$ ${entry.command}\n${entry.output}`
      )
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(content);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setEntries((previous) => [
        ...previous,
        {
          command: "copy",
          output: "Clipboard access is unavailable.",
          type: "error",
        },
      ]);
    }
  }

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#080b12] shadow-2xl transition-all ${
        maximized
          ? "fixed inset-4 z-[100] flex flex-col md:inset-10"
          : "relative"
      }`}
    >
      {/* Terminal title bar */}

      <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#111520] px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500" />

          <span className="h-3 w-3 rounded-full bg-yellow-400" />

          <span className="h-3 w-3 rounded-full bg-emerald-400" />
        </div>

        <div className="hidden items-center gap-2 font-mono text-sm text-slate-400 sm:flex">
          <Terminal size={16} />

          hrishi@hrishios: ~
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={copyTerminal}
            aria-label="Copy terminal output"
            title="Copy terminal output"
            className="text-slate-400 transition hover:text-white"
          >
            {copied ? (
              <Check
                size={17}
                className="text-emerald-400"
              />
            ) : (
              <Copy size={17} />
            )}
          </button>

          <button
            type="button"
            onClick={resetTerminal}
            aria-label="Reset terminal"
            title="Reset terminal"
            className="text-slate-400 transition hover:text-white"
          >
            <RotateCcw size={17} />
          </button>

          <button
            type="button"
            onClick={() => setMaximized(!maximized)}
            aria-label={
              maximized
                ? "Minimize terminal"
                : "Maximize terminal"
            }
            className="text-slate-400 transition hover:text-white"
          >
            {maximized ? (
              <Minimize2 size={17} />
            ) : (
              <Maximize2 size={17} />
            )}
          </button>
        </div>
      </div>

      {/* Terminal output */}

      <div
        ref={outputRef}
        role="log"
        aria-label="Terminal output"
        className={`overflow-y-auto p-5 font-mono text-sm leading-relaxed md:p-7 ${
          maximized
            ? "min-h-0 flex-1"
            : "h-[480px]"
        }`}
      >
        <pre className="mb-6 whitespace-pre-wrap break-words text-emerald-400">
          {initialMessage}
        </pre>

        {entries.map((entry, index) => (
          <div
            key={`${index}-${entry.command}`}
            className="mb-6"
          >
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="font-semibold text-emerald-400">
                hrishi@hrishios
              </span>

              <span className="text-indigo-400">
                ~
              </span>

              <span className="text-slate-500">
                $
              </span>

              <span className="break-all text-white">
                {entry.command}
              </span>
            </div>

            <pre
              className={`whitespace-pre-wrap break-words ${
                entry.type === "error"
                  ? "text-red-400"
                  : entry.type === "success"
                    ? "text-emerald-300"
                    : "text-slate-300"
              }`}
            >
              {entry.output}
            </pre>
          </div>
        ))}
      </div>

      {/* Command input */}

      <div className="flex items-center gap-3 border-t border-white/10 px-5 py-5 font-mono text-sm md:px-7">
        <span className="hidden shrink-0 font-semibold text-emerald-400 sm:inline">
          hrishi@hrishios
        </span>

        <span className="text-indigo-400">~</span>

        <span className="text-emerald-400">$</span>

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(event) =>
            setInput(event.target.value)
          }
          onKeyDown={handleKeyDown}
          placeholder="Enter command..."
          aria-label="Terminal command"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-white caret-emerald-400 outline-none placeholder:text-slate-600"
        />

        <button
          type="button"
          onClick={() => runCommand(input)}
          disabled={!input.trim()}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-40"
        >
          Run
        </button>
      </div>

      {/* Status bar */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#111520] px-5 py-3 font-mono text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

          Terminal Online
        </div>

        <span>
          {history.length} commands executed
        </span>

        <span>UTF-8 | Web Shell</span>
      </div>

      {/* Quick commands */}

      <div className="flex flex-wrap gap-2 border-t border-white/10 p-4">
        {[
          "help",
          "whoami",
          "neofetch",
          "projects",
          "skills",
          "clear",
        ].map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => runCommand(command)}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-slate-400 transition hover:border-indigo-500/30 hover:text-indigo-300"
          >
            $ {command}
          </button>
        ))}
      </div>
    </div>
  );
}