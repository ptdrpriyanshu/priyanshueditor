# Video Editor Portfolio Website

A cinematic, dark-themed personal portfolio built for professional video editors and creative storytellers.

Inspired by modern reference designs with a turquoise aesthetic (`#00D1C1`), fluid animations, interactive portfolio video playback modal, contact dispatch, and central configuration.

---

## 🎨 Theme Palette
- **Background**: `#080808`
- **Primary Accent**: `#00D1C1`
- **Primary Hover**: `#00F0DD`
- **Card Background**: `#111313`
- **Border Color**: `#242929`
- **Main Text**: `#FFFFFF`
- **Secondary Text**: `#B8B8B8`

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm run preview
```

---

## ⚙️ How to Personalize Your Website

Everything is centralized so you can customize the website without touching JSX or CSS layout logic:

### 1. Edit Your Personal Details & Bio
Open [`src/config/siteConfig.js`](file:///Users/priyanshu/priyanshueditor/src/config/siteConfig.js):
- **Name & Title**: `fullName`, `brandName`, `professionalTitle`
- **Greeting & Hero Text**: `greeting`, `heroIntroduction`
- **About Bio & Workflow**: `aboutBio`, `workflowSteps`
- **Services & Skills**: Editable services list and core capabilities
- **Contact Info**: `email`, `whatsappNumber`, `instagramUrl`, `youtubeUrl`
- **Testimonials & Blog**: Add genuine testimonials and article links

### 2. Replace Your Profile Photo
Place your portrait photo at:
```text
public/images/profile.jpg
```
*(The hero and about sections automatically load this photo. If missing, a high-quality fallback is rendered without breaking layout).*

### 3. Add Your Video Portfolio & Thumbnails
Open [`src/data/projects.js`](file:///Users/priyanshu/priyanshueditor/src/data/projects.js):
- Place local videos in `public/videos/` (e.g., `public/videos/reel-1.mp4`) or use direct web video links.
- Place local thumbnails in `public/images/portfolio/`.
- Specify project metadata: `title`, `category` (`reels`, `cinematic`, `business`, `events`), `aspectRatio` (`9:16` or `16:9`), `duration`, and `client`.

---

## 📬 Contact Form & Dispatch Options

1. **Default Mode (Direct Mailto)**:
   - Works immediately out-of-the-box. When a user submits the form, it prepares a formatted message with name, subject, and project brief directly addressed to your configured email.
2. **Backend / Form Endpoint Mode**:
   - Create a `.env` file from [`.env.example`](file:///Users/priyanshu/priyanshueditor/.env.example):
     ```bash
     VITE_CONTACT_FORM_ENDPOINT="https://formspree.io/f/your_form_id"
     ```
   - When set, submissions are sent via `fetch` POST with real loading indicators, success confirmations, and error handling.
3. **WhatsApp Link**:
   - Updates automatically based on `whatsappNumber` in `siteConfig.js`.

---

## 🚢 Deployment to Vercel or GitHub

### Deploying to Vercel
1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your repository. Vercel automatically detects Vite:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

---

## 📁 Project Structure

```text
priyanshueditor/
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   └── portfolio/
│   └── videos/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── VideoModal.jsx
│   │   └── SocialIcons.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Skills.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Blog.jsx
│   │   └── Contact.jsx
│   ├── config/
│   │   └── siteConfig.js
│   ├── data/
│   │   └── projects.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md
```
