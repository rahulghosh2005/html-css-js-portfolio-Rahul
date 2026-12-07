"use client";

import { ColorModeToggle } from "./ColorModeToggle";

export function Masthead({ onOpenCommand }: { onOpenCommand: () => void }) {
  return (
    <header className="studio-masthead studio-width">
      <a href="#top" className="studio-name">
        [ rahul ghosh ]
      </a>
      <nav aria-label="Primary navigation">
        <a href="#working-on">live lab</a>
        <a href="#work">projects</a>
        <a href="#sound">vexxed</a>
        <a href="#profile">about</a>
      </nav>
      <div className="masthead-right">
        <button
          type="button"
          onClick={onOpenCommand}
          aria-label="Open quick index (Command K)"
          className="studio-command"
        >
          [ index <span>⌘K</span> ]
        </button>
        <ColorModeToggle />
      </div>
    </header>
  );
}
