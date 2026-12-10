# Keyboard and dialog checks

Use this checklist after changing search, the visual viewer, or their triggers. Start the site using the README's local development instructions. Test without a mouse, then repeat the dialog checks with a screen reader. These are manual checks to perform, not a record of completed accessibility testing.

## Search

- [ ] Tab to the quick-index button in the navigation and press Enter. The “Search the archive” dialog opens with focus in its search input. Also check opening with Command+K on macOS or Ctrl+K on Windows/Linux.
- [ ] Type `muse`. The MUSE result appears. Clear the input, then use Down/Up: the highlighted result changes, scrolls into view, and wraps at the ends. With a screen reader, check that the status announces the entry count and selected title.
- [ ] Type `zzzz-no-match`. A “No results” message appears; Down/Up and Enter do not activate anything. Clear the query and confirm results return.
- [ ] Use Tab and Shift+Tab through the input, close button, and results. Focus stays inside the modal and remains visible. Press Escape; the dialog closes, page scrolling resumes, and focus returns to the opening button.
- [ ] Reopen search, type `muse`, and press Enter. The MUSE project page opens. Return to the home page before the viewer checks.

## Visual viewer

- [ ] Open search, type `Yuunme Vancouver`, and press Enter. The visual viewer opens with focus on “Close visual archive”. With a screen reader, check that the dialog has the work title and description.
- [ ] With a viewer button focused, use Left/Right and the “Previous work” / “Next work” buttons. The title, position, description, and media update together; navigation wraps at the ends. Check that the updated title and position are announced.
- [ ] Tab and Shift+Tab through the viewer. Focus stays inside the modal. Press Command/Ctrl+K while it is open: a second search dialog must not appear.
- [ ] Navigate to “In-Flight Animation”. Focus the native video controls and check playback and the browser's seeking/volume shortcuts. Arrow keys on the video must not switch to another archive entry.
- [ ] Press Escape and confirm the viewer closes and page scrolling resumes. Also open the viewer directly from the home page's “Play In-Flight Motion Study” button, then close it with Escape and with its close button in separate passes. Focus should return to that trigger when it is still present.

When reporting a failure, include the browser, operating system, screen reader (if used), opening control, exact keys, expected result, and observed focus or behavior.

Implementation references: [search dialog](../src/components/CommandIndex.tsx), [visual viewer](../src/components/VisualArchive.tsx), and [global search shortcut](../src/components/PortfolioClient.tsx).
