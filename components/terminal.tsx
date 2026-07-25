"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { sectionIds } from "@/constants";
import { useContent } from "@/context/content-provider";

type TerminalLine = {
  type: "command" | "output" | "comment";
  content: string;
};

type TerminalProps = {
  title?: string;
  lines: TerminalLine[];
  className?: string;
  /** Enables a real command input wired to site navigation and content. */
  interactive?: boolean;
};

type HistoryEntry = {
  command: string;
  output: TerminalLine[];
};

const COMMAND_LIST = [
  ["help", "Show this list"],
  ["whoami", "About me"],
  ["skills", "Scroll to the skills galaxy"],
  ["projects", "Open /projects"],
  ["experience", "Open /experience"],
  ["resume", "Open /resume"],
  ["contact", "Open /contact"],
  ["github", "Open my GitHub profile"],
  ["clear", "Clear the terminal"],
] as const;

function buildHelpOutput(): TerminalLine[] {
  return [
    { type: "output", content: "Available commands:" },
    ...COMMAND_LIST.map(([name, desc]) => ({
      type: "output" as const,
      content: `  ${name.padEnd(11)} ${desc}`,
    })),
  ];
}

function buildWhoamiOutput(content: {
  site: { name: string; title: string; description: string };
}): TerminalLine[] {
  return [
    { type: "output", content: content.site.name },
    {
      type: "output",
      content:
        content.site.title.split("|")[1]?.trim() ?? content.site.title,
    },
    { type: "comment", content: content.site.description },
  ];
}

function buildSkillsOutput(
  skills: Array<{ name: string }>,
): TerminalLine[] {
  return [
    { type: "output", content: skills.map((skill) => skill.name).join(", ") },
    { type: "comment", content: "Scrolling to the skills galaxy..." },
  ];
}

function buildProjectsOutput(
  projects: Array<{ title: string }>,
): TerminalLine[] {
  return [
    { type: "output", content: `${projects.length} projects found:` },
    ...projects.map((project) => ({
      type: "output" as const,
      content: `  - ${project.title}`,
    })),
    { type: "comment", content: "Opening /projects..." },
  ];
}

function buildExperienceOutput(
  experiences: Array<{
    role: string;
    company: string;
    startDate: string;
    endDate: string;
  }>,
): TerminalLine[] {
  return [
    ...experiences.map((experience) => ({
      type: "output" as const,
      content: `  - ${experience.role} @ ${experience.company} (${experience.startDate} — ${experience.endDate})`,
    })),
    { type: "comment", content: "Opening /experience..." },
  ];
}

function renderLine(line: TerminalLine, key: React.Key) {
  return (
    <span
      key={key}
      className={cn(
        "block animate-in fade-in slide-in-from-bottom-1 duration-300",
        line.type === "command" && "text-foreground",
        line.type === "output" && "text-muted-foreground",
        line.type === "comment" && "text-muted-foreground/80",
      )}
    >
      {line.type === "command" ? (
        <>
          <span className="text-primary" aria-hidden="true">
            ${" "}
          </span>
          {line.content}
        </>
      ) : line.type === "comment" ? (
        <># {line.content}</>
      ) : (
        line.content
      )}
    </span>
  );
}

export function Terminal({
  title = "terminal",
  lines,
  className,
  interactive = false,
}: TerminalProps) {
  const content = useContent();
  const prefersReducedMotion = useReducedMotion();
  const router = useRouter();
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const [visibleCount, setVisibleCount] = React.useState(
    prefersReducedMotion ? lines.length : 0,
  );
  const [introHidden, setIntroHidden] = React.useState(false);
  const [history, setHistory] = React.useState<HistoryEntry[]>([]);
  const [value, setValue] = React.useState("");
  const [commandLog, setCommandLog] = React.useState<string[]>([]);
  const [logIndex, setLogIndex] = React.useState<number | null>(null);
  const [inputFocused, setInputFocused] = React.useState(false);

  const introDone = prefersReducedMotion || visibleCount >= lines.length;

  React.useEffect(() => {
    if (prefersReducedMotion || visibleCount >= lines.length) return;
    const timeout = setTimeout(() => setVisibleCount((count) => count + 1), 260);
    return () => clearTimeout(timeout);
  }, [visibleCount, lines.length, prefersReducedMotion]);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [visibleCount, history]);

  function navigate(path: string) {
    window.setTimeout(() => router.push(path), 450);
  }

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setCommandLog((log) => [...log, trimmed]);
    setLogIndex(null);
    setValue("");

    const cmd = trimmed.toLowerCase();
    let output: TerminalLine[];

    switch (cmd) {
      case "help":
        output = buildHelpOutput();
        break;
      case "whoami":
        output = buildWhoamiOutput(content);
        break;
      case "skills":
        output = buildSkillsOutput(content.skills);
        document.getElementById(sectionIds.skills)?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
        break;
      case "projects":
        output = buildProjectsOutput(content.projects);
        navigate("/projects");
        break;
      case "experience":
        output = buildExperienceOutput(content.experiences);
        navigate("/experience");
        break;
      case "resume":
        output = [{ type: "output", content: "Opening /resume..." }];
        navigate("/resume");
        break;
      case "contact":
        output = [{ type: "output", content: "Opening /contact..." }];
        navigate("/contact");
        break;
      case "github":
        output = [
          {
            type: "output",
            content: `Opening ${content.site.links.github}...`,
          },
        ];
        window.open(content.site.links.github, "_blank", "noopener,noreferrer");
        break;
      case "clear":
        setHistory([]);
        setIntroHidden(true);
        return;
      default:
        output = [
          { type: "output", content: `command not found: ${cmd}` },
          { type: "comment", content: "Type 'help' to see available commands." },
        ];
    }

    setHistory((h) => [...h, { command: trimmed, output }]);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      runCommand(value);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!commandLog.length) return;
      const nextIndex = logIndex === null ? commandLog.length - 1 : Math.max(0, logIndex - 1);
      setLogIndex(nextIndex);
      setValue(commandLog[nextIndex] ?? "");
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (logIndex === null) return;
      const nextIndex = logIndex + 1;
      if (nextIndex >= commandLog.length) {
        setLogIndex(null);
        setValue("");
      } else {
        setLogIndex(nextIndex);
        setValue(commandLog[nextIndex] ?? "");
      }
    }
  }

  return (
    <div
      className={cn(
        "glow-border overflow-hidden rounded-xl border border-border/60 bg-card/80 text-card-foreground shadow-sm backdrop-blur-xl",
        className,
      )}
      role="region"
      aria-label={title}
      onClick={() => interactive && inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 border-b border-border/60 bg-muted/40 px-4 py-2">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-red-500/80" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-yellow-500/80" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-green-500/80" />
        <p className="ml-2 truncate font-mono text-xs text-muted-foreground">{title}</p>
      </div>

      <div
        ref={scrollRef}
        className={cn(
          "overflow-y-auto overflow-x-hidden",
          interactive && "max-h-80",
        )}
      >
        <pre className="whitespace-pre-wrap break-words p-4 font-mono text-sm leading-relaxed">
          <code>
            {!introHidden &&
              lines.slice(0, visibleCount).map((line, index) => renderLine(line, `intro-${index}`))}
            {history.map((entry, i) => (
              <React.Fragment key={`entry-${i}`}>
                {renderLine({ type: "command", content: entry.command }, `entry-${i}-cmd`)}
                {entry.output.map((line, j) => renderLine(line, `entry-${i}-${j}`))}
              </React.Fragment>
            ))}
          </code>
        </pre>

        {interactive && introDone ? (
          <div className="flex items-center gap-2 px-4 pb-4 font-mono text-sm">
            <span className="text-primary" aria-hidden="true">
              $
            </span>
            <input
              ref={inputRef}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal command input"
              placeholder="type 'help'"
              className="flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/50"
            />
            {!inputFocused ? (
              <span aria-hidden="true" className="animate-caret-blink h-4 w-2 bg-primary" />
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
