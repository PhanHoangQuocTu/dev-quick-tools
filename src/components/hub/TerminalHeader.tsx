import { Link, useNavigate } from "react-router-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { filterTools } from "@/lib/tools";
import { Button } from "@/components/ui/button";

export const TerminalHeader = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingSearchRef = useRef<string | null>(null);
  const latestQueryRef = useRef(query);
  latestQueryRef.current = query;
  const navigate = useNavigate();
  const matches = filterTools(query);

  const reportSearch = useCallback((value: string) => {
    const normalized = value.trim();
    if (!normalized || pendingSearchRef.current !== normalized) return;

    pendingSearchRef.current = null;
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
      searchTimerRef.current = null;
    }

    const resultCount = filterTools(normalized).length;
    window.__lovableEvents?.track?.("project.tool_search", {
      result_count: resultCount,
      has_results: resultCount > 0,
    });
  }, []);

  const openTool = (slug: string) => {
    reportSearch(query);
    navigate(`/${slug}`);
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => inputRef.current?.focus());
      }
      if (e.key === "Escape") {
        reportSearch(latestQueryRef.current);
        setOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reportSearch]);

  useEffect(() => () => {
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
  }, []);

  return (
    <header className="w-full">
      <div className="flex items-center justify-between gap-4 px-4 md:px-6 py-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="bg-primary text-primary-foreground px-2 py-0.5 text-xs md:text-sm font-bold tracking-wide">
            DevHub
          </span>
        </Link>

        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              const nextQuery = e.target.value;
              const normalized = nextQuery.trim();
              setQuery(nextQuery);
              setActiveIndex(0);
              setOpen(true);
              if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
              pendingSearchRef.current = normalized || null;
              searchTimerRef.current = normalized
                ? setTimeout(() => reportSearch(normalized), 600)
                : null;
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => {
              reportSearch(query);
              setTimeout(() => setOpen(false), 150);
            }}
            placeholder="Search tools..."
            aria-label="Search tools"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open && query.trim().length > 0}
            aria-controls="tool-search-results"
            aria-activedescendant={open && matches[activeIndex] ? `tool-result-${matches[activeIndex].slug}` : undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" && matches.length > 0) {
                e.preventDefault();
                setActiveIndex((index) => (index + 1) % matches.length);
              }
              if (e.key === "ArrowUp" && matches.length > 0) {
                e.preventDefault();
                setActiveIndex((index) => (index - 1 + matches.length) % matches.length);
              }
              if (e.key === "Enter" && matches[activeIndex]) {
                e.preventDefault();
                openTool(matches[activeIndex].slug);
              }
            }}
            className="w-full border border-border bg-input/40 py-2 pl-9 pr-20 text-sm transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Clear search"
              title="Clear search"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                reportSearch(query);
                setQuery("");
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              className="absolute right-10 top-1/2 h-7 w-7 -translate-y-1/2"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
          <div className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 items-center gap-1 sm:flex">
            <kbd className="border border-border px-1 text-[10px] text-muted-foreground">⌘</kbd>
            <kbd className="border border-border px-1 text-[10px] text-muted-foreground">K</kbd>
          </div>

          {open && query.trim() && (
            <div
              id="tool-search-results"
              role="listbox"
              aria-label="Matching tools"
              className="scrollbar-terminal absolute left-0 right-0 top-full z-50 mt-1 max-h-80 overflow-auto border border-border bg-popover shadow-lg"
            >
              {matches.length === 0 ? (
                <div className="px-3 py-3 text-sm text-muted-foreground">No tools found</div>
              ) : (
                matches.map((tool, index) => (
                  <Button
                    key={tool.slug}
                    id={`tool-result-${tool.slug}`}
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    variant="ghost"
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => openTool(tool.slug)}
                    className={`h-auto w-full justify-start rounded-none border-b border-border/50 px-3 py-2.5 text-left last:border-0 ${index === activeIndex ? "bg-muted text-primary" : ""}`}
                  >
                    <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5 whitespace-normal">
                      <span className="flex w-full items-center justify-between gap-3">
                        <span className="truncate font-medium">{tool.name}</span>
                        <span className="shrink-0 text-[10px] uppercase text-muted-foreground">{tool.category}</span>
                      </span>
                      <span className="line-clamp-1 text-xs font-normal text-muted-foreground">{tool.short}</span>
                    </span>
                  </Button>
                ))
              )}
            </div>
          )}
        </div>

        <div className="hidden md:block w-12" />
      </div>
    </header>
  );
};
