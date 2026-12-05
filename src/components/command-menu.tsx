"use client";

import * as React from "react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

interface Props {
  links: { url: string; title: string }[];
  sections: { id: string; title: string }[];
  email: string;
}

export const CommandMenu = ({ links, sections, email }: Props) => {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden items-center gap-1.5 border border-rule px-2 py-1 transition-colors hover:border-ink hover:text-ink md:inline-flex"
        aria-label="Open command menu"
      >
        <kbd className="font-mono">⌘K</kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Jump to a section, open a link…"
          className="font-serif text-base"
        />
        <CommandList className="font-serif">
          <CommandEmpty>Nothing here.</CommandEmpty>
          <CommandGroup heading="Go to">
            {sections.map((s) => (
              <CommandItem
                key={s.id}
                onSelect={() =>
                  run(() =>
                    document
                      .getElementById(s.id)
                      ?.scrollIntoView({ behavior: "smooth" }),
                  )
                }
              >
                {s.title}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Do">
            <CommandItem
              onSelect={() =>
                run(() => navigator.clipboard?.writeText(email))
              }
            >
              Copy email address
            </CommandItem>
            <CommandItem onSelect={() => run(() => window.print())}>
              Save résumé as PDF
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Elsewhere">
            {links.map(({ url, title }) => (
              <CommandItem
                key={url}
                onSelect={() => run(() => window.open(url, "_blank"))}
              >
                {title}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
};
