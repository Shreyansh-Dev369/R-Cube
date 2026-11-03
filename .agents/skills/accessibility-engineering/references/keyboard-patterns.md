# Keyboard Interaction Contracts

- **Modal Dialog**: `Tab` / `Shift+Tab` cycles through modal controls. `Escape` closes modal and restores focus to trigger.
- **Dropdown / Menu**: `ArrowDown` / `ArrowUp` moves between items. `Enter` / `Space` activates. `Escape` closes menu.
- **Tabs**: `ArrowLeft` / `ArrowRight` cycles active tab. `Tab` moves focus into the associated `tabpanel`.
- **Accordion**: `Enter` or `Space` expands/collapses panel. `aria-expanded="true/false"` reflects state.