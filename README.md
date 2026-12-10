# MediQueue

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A browser-based clinic appointment and queue management prototype built with vanilla JavaScript.

## Features

- Appointment booking with patient details, doctor selection, date and time.
- Automatically generated queue numbers.
- Normal and urgent priority labels.
- Appointment status filters and cancellation.
- Card-based queue navigation.
- Browser localStorage persistence.

## Appointment workflow

Waiting → Confirmed → In Consultation → Completed

## Getting started

```bash
git clone https://github.com/Kaushik1234q/mediqueue.git
cd mediqueue
```

Open `index.html` in a browser or use a local static web server. No npm installation or backend is required.

## Project structure

| File | Purpose |
| --- | --- |
| index.html | Appointment interface and form |
| style.css | Visual styling |
| script.js | Booking, queue navigation, status changes and storage |
| .github/workflows/deploy.yml | GitHub Pages deployment workflow |

## Limitations

This is a learning prototype, not a production medical system. Data is stored locally in the browser without authentication or a shared database. Use fictional patient data only. Queue numbering and filtered status updates need further robustness improvements before real-world use.
