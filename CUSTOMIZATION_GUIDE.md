# Portfolio Customization Guide

Welcome to your premium portfolio! Here's how to customize it with your own content.

## 📝 Personal Information

### Update Contact Details
Open `/src/app/components/ContactSection.tsx` and update:
- Email address (line ~31)
- Phone number (line ~37)
- LinkedIn URL and username (line ~43)
- GitHub URL and username (line ~49)

### Update Hero Section
Open `/src/app/components/HeroSection.tsx` to customize:
- Introduction text
- Call-to-action buttons
- Personal tagline

## 📸 Adding Project Screenshots

### Featured Project Phone Mockup
1. Prepare your app screenshots (recommended: 1080x2400px)
2. Open `/src/app/components/FeaturedProjectSection.tsx`
3. Find the phone mockup section (around line ~68)
4. Replace the placeholder with your images
5. Arrange them in order: Home → Detection → Results → Profile

### Project Gallery
Open `/src/app/components/ProjectGallerySection.tsx`:
1. The gallery currently shows 6 placeholder items
2. Replace each placeholder with your actual screenshots
3. Add hover effects or captions as needed

## 💼 Experience Section

Open `/src/app/components/ExperienceSection.tsx`:
1. Update the `experiences` array with your own work history
2. Add/remove positions as needed
3. Update job titles, companies, dates, and descriptions

## 🛠️ Skills Section

Open `/src/app/components/SkillsSection.tsx`:
1. Modify the `skillCategories` array
2. Add/remove skills based on your expertise
3. Update category names and icons

## 🎓 Academic Information

Open `/src/app/components/AchievementsSection.tsx`:
1. Update university name
2. Modify CGPA and graduation date
3. Add/remove achievement cards

## 🎨 Styling & Theme

### Colors
The portfolio uses cyan/blue/teal gradients. To change:
1. Open `/src/styles/theme.css`
2. Modify color variables for light and dark themes
3. Update gradient classes in components (e.g., `from-cyan-500 to-blue-500`)

### Dark/Light Mode
- Default theme is set to dark mode
- Users can toggle using the button in the navbar
- To change default: Edit `/src/app/App.tsx` line 15

## 📁 Project Structure

```
/src/app/
├── components/
│   ├── Navbar.tsx              # Navigation bar
│   ├── HeroSection.tsx         # Landing section
│   ├── AchievementsSection.tsx # Academic achievements
│   ├── SkillsSection.tsx       # Technical skills
│   ├── FeaturedProjectSection.tsx # Main project showcase
│   ├── ProjectGallerySection.tsx  # Screenshot gallery
│   ├── ExperienceSection.tsx   # Work experience
│   ├── ContactSection.tsx      # Contact form & links
│   ├── Footer.tsx              # Footer
│   ├── LoadingScreen.tsx       # Loading animation
│   ├── ScrollToTop.tsx         # Scroll to top button
│   └── ParticlesBackground.tsx # Animated background
└── App.tsx                     # Main app component
```

## 🚀 Tips for Best Results

### Screenshots
- Use consistent dimensions (9:16 aspect ratio for mobile)
- Ensure good lighting and contrast
- Capture key features of your app
- Show progression: Login → Main Feature → Results

### Content Writing
- Keep descriptions concise and impactful
- Use action verbs (Built, Developed, Implemented)
- Highlight measurable achievements
- Focus on technologies and skills used

### Performance
- Optimize images before adding (compress PNGs/JPGs)
- Keep animations smooth by limiting complex effects
- Test on mobile devices for responsiveness

## 📧 Getting Help

If you need to:
- Add more sections
- Change animations
- Modify layouts
- Fix responsive issues

Feel free to customize any component by editing the respective `.tsx` files!

## ✨ Pro Tips

1. **CV Download**: Connect the "Download CV" button to your actual CV file
2. **Analytics**: Consider adding Google Analytics for tracking
3. **SEO**: Update meta tags for better search visibility
4. **Favicon**: Add a custom favicon in the public folder
5. **Domain**: Deploy to a custom domain for professional look

---

**Made with ❤️ using React, Tailwind CSS, and Motion**
