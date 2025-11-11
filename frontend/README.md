# Ayush Tripathi - Portfolio

A modern, responsive portfolio website built with React, Vite, and Bootstrap 5.

![Portfolio](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-4.4.5-purple)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.2-violet)

## 🚀 Features

- **Modern Design**: Clean and professional UI with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Fast**: Built with Vite for lightning-fast development and build times
- **Bootstrap 5**: Leveraging Bootstrap 5 via CDN for styling
- **Multiple Sections**:
  - Hero section with introduction
  - About section with personal information
  - Skills section with progress bars
  - Projects showcase with cards
  - Certifications section
  - Contact form
  - Footer with social links

## 🛠️ Technologies Used

- **React 18.2.0** - JavaScript library for building user interfaces
- **Vite 4.4.5** - Next generation frontend tooling
- **Bootstrap 5.3.2** - CSS framework (via CDN)
- **Bootstrap Icons** - Icon library (via CDN)
- **JavaScript (ES6+)** - Programming language

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (version 14 or higher)
- npm (comes with Node.js)

## 🔧 Installation

1. **Clone the repository or navigate to the project folder**
   ```bash
   cd c:\Users\dell\Desktop\Ayush_Tripathi_Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   The application will be running at `http://localhost:5173`

## 📦 Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## 🎨 Customization

### Update Personal Information

1. **Navbar** - Edit `src/components/Navbar.jsx` to change navigation items
2. **Hero Section** - Edit `src/components/Hero.jsx` to update your introduction
3. **About Section** - Edit `src/components/About.jsx` to add your bio
4. **Skills** - Edit `src/components/Skills.jsx` to add/modify your skills
5. **Projects** - Edit `src/components/Projects.jsx` to showcase your projects
6. **Certifications** - Edit `src/components/Certifications.jsx` to add your certifications
7. **Contact** - Edit `src/components/Contact.jsx` to update contact information

### Change Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #0d6efd;
  --secondary-color: #6c757d;
  --dark-bg: #212529;
  --light-bg: #f8f9fa;
}
```

### Update Images

Replace placeholder images in the components with your own:
- Hero section profile image
- About section workspace image
- Project screenshots

## 📁 Project Structure

```
Ayush_Tripathi_Portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🌐 Deployment

You can deploy this portfolio to various platforms:

### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### Vercel
```bash
npm run build
vercel --prod
```

### GitHub Pages
```bash
npm run build
# Push the dist folder to gh-pages branch
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🎯 Components Overview

### Navbar
- Fixed navigation bar with smooth scroll
- Transparent on top, becomes solid on scroll
- Responsive mobile menu

### Hero
- Eye-catching introduction section
- Social media links
- Call-to-action buttons

### About
- Personal introduction
- Key highlights with icons
- Professional image

### Skills
- Technical skills with progress bars
- Tools and technologies badges
- Clean card-based layout

### Projects
- Project showcase cards
- Technology tags
- GitHub and live demo links

### Certifications
- Professional certifications display
- Issuer information
- Clean card layout

### Contact
- Contact information cards
- Working contact form
- Email integration ready

### Footer
- Quick links
- Social media links
- Copyright information

## 🤝 Contributing

Feel free to fork this project and customize it for your own use!

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Ayush Tripathi**

- GitHub: [@ayushtri6269](https://github.com/ayushtri6269)
- LinkedIn: [Ayush Tripathi](https://www.linkedin.com/in/ayush-tripathi-1bb39b268)
- Email: ayushtripathi2640@gmail.com
- Location: Lucknow, Uttar Pradesh, India

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite team for the blazing fast build tool
- Bootstrap team for the comprehensive CSS framework
- Icons from Bootstrap Icons

---

**Note**: Remember to update all placeholder content (images, links, personal information) with your actual details before deploying!

Made with ❤️ using React + Vite + Bootstrap
