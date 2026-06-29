# Personal Portfolio Website

A modern, responsive portfolio website with a secure admin panel to manage projects, resume, contact information, skills, and other portfolio content without modifying the source code.

## 🚀 Features

* Responsive design for desktop, tablet, and mobile
* Secure admin authentication
* Project management
* Resume upload and update
* Contact information management
* Message sending sing EmailJS
* Image upload using Cloudinary
* Real-time data storage with Firebase
* Modern and clean UI
* Smooth user experience

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* JavaScript

### Backend & Database

* Firebase Authentication
* Cloud Firestore

### Cloud Storage

* Cloudinary


## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/mudabbir-alam/portfolio_with_cms.git
```

Navigate to the project directory:

```bash
cd portfolio_with_cms
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🔐 Environment Variables

Create a `.env` file in the project root and add the following:

```env
VITE_FB_API_KEY=
VITE_FB_AUTH_DOMAIN=
VITE_FB_PROJECT_ID=
VITE_FB_STORAGE_BUCKET=
VITE_FB_MESSAGING_SENDER_ID=
VITE_EB_APP_ID=

VITE_CLOUD_NAME=


VITE_EMAILJS_PUBLIC=
VITE_EMAILJS_TEMPLATE=
VITE_EMAILJS_SERVICE=
```

> Never commit your `.env` file to GitHub.

## 🌐 Live Demo

https://mudabbir-alam.vercel.app


## 👨‍💻 Author

**Mudabbir Alam**

If you like this project, feel free to ⭐ the repository.
