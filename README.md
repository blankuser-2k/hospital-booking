# Hospital OP Queue Management System

A modern multi-page website for managing hospital outpatient queues.

## Features

- Hospital selection
- Department selection
- Doctor selection
- Patient login/register
- Patient dashboard with queue info
- Public queue display
- Admin controls for managing the queue

## Technologies

- HTML5
- CSS3 (Responsive design with Flexbox/Grid)
- JavaScript (ES6+)

## Folder Structure

```
hospital-op-queue-system/
├── index.html          # Hospital selection
├── department.html     # Department selection
├── doctor.html         # Doctor selection
├── login.html          # Patient login/register
├── dashboard.html      # Patient dashboard
├── queue.html          # Queue display
├── admin.html          # Admin dashboard
├── css/
│   └── style.css       # Stylesheet
└── js/
    └── script.js       # JavaScript functionality
```

## Usage

1. Open `index.html` in a web browser.
2. Select a hospital and proceed through the steps.
3. Register or login as a patient.
4. View your queue status in the dashboard.
5. Admins can use `admin.html` to manage the queue.

## Data Storage

The application uses localStorage for data persistence:
- Patient registrations
- Queue data
- Current selections

## Browser Compatibility

Works in modern browsers that support ES6 and localStorage.

## Troubleshooting

- If pages don't navigate, ensure JavaScript is enabled.
- Clear localStorage if data gets corrupted: Open browser dev tools > Application > Local Storage > Clear.