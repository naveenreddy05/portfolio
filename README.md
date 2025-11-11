# NR Portfolio

This is a personal portfolio website for Naveen Reddy, built with Next.js, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Firebase Hosting](https://firebase.google.com/docs/hosting)

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Deployment to Firebase

This project is configured for deployment with Firebase.

### Prerequisites

1.  You must have a Firebase project.
2.  Install the Firebase CLI: `npm install -g firebase-tools`.
3.  Login to Firebase: `firebase login`.

### Configuration

1.  Update `.firebaserc` with your Firebase project ID:
    ```json
    {
      "projects": {
        "default": "<YOUR_FIREBASE_PROJECT_ID>"
      }
    }
    ```

### Deploy

1.  Build the application:
    ```bash
    npm run build
    ```

2.  Deploy to Firebase Hosting:
    ```bash
    firebase deploy --only hosting
    ```

The project is set up to use Firebase App Hosting, which automatically handles the Next.js server. The `apphosting.yaml` file configures this behavior.
