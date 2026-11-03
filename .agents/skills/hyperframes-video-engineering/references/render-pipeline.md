# CLI Commands & Export Workflows

1. **Verify Contract**: `npx hyperframes check --json` (catches timing overlaps, font errors, unregistered timelines).
2. **Local Studio Preview**: `npx hyperframes preview` (opens browser studio for visual scrub inspection).
3. **Render to MP4**: `npx hyperframes render --output dist/launch.mp4` (deterministic Chromium headless frame capture + FFmpeg encoding).