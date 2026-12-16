# Responsive Personal Portfolio

## Project Overview

This project is G Sai Sravani's personal portfolio, built with HTML5, CSS3,
Bootstrap 5, JavaScript, and jQuery. Its content is maintained directly in the
project files and can be edited as the portfolio changes.

The project does not use a frontend framework, build tool, or backend. Portfolio
content is written directly in `index.html`.

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- jQuery

## Directory Structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Features Implemented

- Responsive Bootstrap navigation with mobile collapsing
- Aurora-inspired dark theme and matching light theme
- Persistent theme preference using `localStorage`
- Home, About, Skills, Projects, and Contact sections
- Consistent responsive project cards
- Portfolio profile information and social links
- jQuery contact-form validation
- Validated contact form that opens a prefilled email draft through `mailto:`
- Smooth in-page navigation
- Back-to-top button
- Configurable public GitHub repository integration
- Loading, unconfigured, success, repository-not-found, API-error, and rate-limit states
- Semantic HTML and accessible form labels
- Reduced-motion support

## Open and Run the Project

No compilation or build process is required.

Open `portfolio/index.html` directly in a browser. If browser security rules
prevent a CDN resource or the GitHub API request from loading in direct-file
mode, serve the `portfolio` directory with a local static server.

Example static-server command:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/` and navigate into the portfolio directory
if it is not the server root.

## External CDN Dependencies

- Bootstrap 5.3.3 CSS:
  `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css`
- Bootstrap 5.3.3 JavaScript:
  `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js`
- jQuery 3.7.1:
  `https://code.jquery.com/jquery-3.7.1.min.js`

An internet connection is required to load these dependencies.

## Featured GitHub Repository Configuration

The GitHub username is configured in `js/script.js`:

```javascript
const GITHUB_USERNAME = "sravspace";
```

To display one featured public repository, set its repository name:

```javascript
const FEATURED_REPOSITORY = "repository-name";
```

`FEATURED_REPOSITORY` is currently empty, so no repositories are displayed.
The integration does not automatically list repositories. When configured, it
requests only the selected repository from:

```text
https://api.github.com/repos/{username}/{repository}
```

The profile links are https://github.com/sravspace and
https://www.linkedin.com/in/g-sai-sravani. The footer email link uses
`mailto:saisravani2306@gmail.com`.

## Contact Form Behaviour

The contact form validates:

- Required full name
- Required, properly formatted email address
- Required subject
- Required message containing at least 20 characters

After validation succeeds, the form opens a `mailto:` draft addressed to
`saisravani2306@gmail.com`. It prepopulates the subject with `Contact Form:`
followed by the visitor's subject, and includes the visitor's name, email
address, and message in the body.

The form does not send an email or contact a server. The visitor must review
the draft and press Send in their email application. Opening the application
depends on the visitor's browser and device having an email handler configured;
the status notice describes the expected handoff and does not confirm delivery.

## Personalization

The portfolio content is currently customized for its owner. To update it,
edit the relevant content directly in `index.html`, including:

- Name
- Professional introduction
- Academic or professional role
- Biography and academic background
- Areas of interest
- Professional goals
- Skills
- Project titles, descriptions, technologies, and links

## Known Limitations

- The contact form has no backend and does not deliver email automatically; it
  relies on the visitor's configured `mailto:` handler and manual sending.
- The GitHub API can be affected by unauthenticated rate limits.
- A featured repository must be configured by name before it is displayed.
- Project repository and live-demo links remain placeholders until replaced.
- CDN availability is required unless the dependencies are hosted locally.
- Opening the project through a static server is recommended for browser
  testing.
