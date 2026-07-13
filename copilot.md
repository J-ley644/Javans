# Copilot Guidance for Job Recruitment Portal

## Project summary
This project is a simple job recruitment portal that allows employers to post job listings and users to browse them. The current implementation is a lightweight frontend app built with Vite and vanilla JavaScript.

## Recommended project structure
- index.html: main HTML entry file for the app
- package.json: project metadata and scripts
- vite.config.js: Vite configuration
- src/main.js: app bootstrap file
- src/app.js: job form handling, list rendering, and delete actions
- src/styles/main.css: shared styling for the portal
- copilot.md: project-specific instructions for future changes

## Technology choices
- Vite for development and build tooling
- HTML5 for structure
- CSS3 for styling
- Vanilla JavaScript for interactivity
- No backend is currently required

## Development guidance
- Keep the interface simple, clean, and readable.
- Use semantic HTML and accessible labels for forms.
- Keep JavaScript organized in small, focused functions.
- Preserve the core flow: add job, display job, delete job.
- Prefer lightweight updates and avoid unnecessary framework complexity for now.

## Future improvement ideas
- Save jobs in localStorage
- Add search and filter controls
- Add a dedicated job details page
- Add application forms and applicant tracking
- Add backend persistence with a database
