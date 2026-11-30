import { useState } from "react";
import { Link } from "react-router-dom";
import { filterTools, toolCategories } from "@/lib/tools";
import { AdSlot } from "@/components/hub/AdSlot";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const visibleTools = filterTools("", selectedCategory);
  const categories = ["All", ...toolCategories];

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-4 py-7 md:px-6 md:py-10">
      <section className="flex flex-col gap-3">
        <h1 className="flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight md:text-4xl">
          Dev Utility Hub
          <span className="inline-block h-7 w-2 bg-primary md:h-9" aria-hidden />
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Fast tools for everyday development.
        </p>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Browse tools</h2>
            <p className="mt-1 text-xs text-muted-foreground" aria-live="polite">
              {visibleTools.length} {visibleTools.length === 1 ? "tool" : "tools"}
              {selectedCategory !== "All" ? ` · ${selectedCategory}` : " available"}
            </p>
          </div>
        </div>

        <div className="scrollbar-terminal mb-5 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter tools by category">
          {categories.map((category) => (
            <Button
              key={category}
              type="button"
              variant={selectedCategory === category ? "default" : "outline"}
              aria-pressed={selectedCategory === category}
              onClick={() => {
                if (selectedCategory === category) return;
                setSelectedCategory(category);
                window.__lovableEvents?.track?.("project.tool_category_filter", {
                  category,
                  result_count: filterTools("", category).length,
                });
              }}
              className="h-8 shrink-0 rounded-none px-3 text-xs"
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visibleTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.slug}
                to={`/${tool.slug}`}
                aria-label={`Open ${tool.name}`}
                className="group flex min-h-[150px] flex-col border border-border bg-card/30 p-4 transition-colors hover:border-primary hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-border font-bold text-xs transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    {tool.symbol}
                  </div>
                  <span className="text-[10px] uppercase text-muted-foreground">{tool.category}</span>
                </div>
                <h3 className="mb-1 text-base font-bold group-hover:text-primary">
                  {tool.name}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {tool.short}
                </p>
                <div className="mt-3 flex items-center justify-between text-[10px] uppercase">
                  <Icon className="h-4 w-4 text-muted-foreground group-hover:text-primary" aria-hidden />
                  <span className="text-primary group-hover:underline">Open tool →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <AdSlot slot="home-bottom" variant="banner" />
    </div>
  );
};

export default Index;
