# EverCare Kids Daycare Website

A modern, responsive daycare website built with HTML5, Tailwind CSS, and vanilla JavaScript.

## Project Structure

```
evercare-kids/
├── index.html           # Home page
├── about.html           # About us page
├── services.html        # Services & programs page
├── rates.html          # Pricing & enrollment page
├── faq.html            # Frequently asked questions page
├── css/
│   └── style.css       # Custom global styles
├── js/
│   └── main.js         # Shared JavaScript functionality
├── assets/
│   └── images/         # Image assets (add your images here)
└── README.md           # This file
```

## Pages Overview

### index.html (Home)
- Hero section with call-to-action
- Key features highlighting why choose EverCare Kids
- CTA section for booking tours
- Newsletter signup

### about.html (About Us)
- Company mission, vision, and values
- Meet the team section
- Why parents choose us
- Facility overview

### services.html (Services)
- Age-based programs (Infant, Toddler, Preschool)
- Additional services (Extended hours, parent portal, nutrition, etc.)
- Curriculum philosophy
- Program highlights

### rates.html (Rates & Enrollment)
- Pricing tiers for each age group
- What's included in each program
- Enrollment information
- Special promotions

### faq.html (FAQ)
- Expandable accordion with common questions
- Topics: Registration, daily schedule, nutrition, safety, vacation policy
- Interactive Q&A with WhatsApp contact option

## Technologies Used

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first CSS framework (via CDN)
- **Vanilla JavaScript**: Interactive features and navigation
- **Google Fonts**: Plus Jakarta Sans font family
- **Material Symbols**: Icon library from Google

## Features

✅ Fully responsive design (mobile, tablet, desktop)
✅ Dark mode support
✅ Smooth scrolling navigation
✅ Mobile hamburger menu
✅ Accessible color palette with proper contrast
✅ Interactive accordion elements
✅ Optimized performance
✅ SEO-friendly structure
✅ Clean, maintainable code

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- A local web server (optional but recommended for development)

### Installation

1. Clone or download this project
2. Open any HTML file in your browser
3. Or use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   
   # Node.js (with http-server)
   npx http-server
   ```

4. Visit `http://localhost:8000` in your browser

## Customization

### Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary: #4c6455;
    --secondary: #835418;
    --tertiary: #924c00;
    /* ... more colors ... */
}
```

Or modify Tailwind config in HTML files:
```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: "#4c6455",
                // ... more colors ...
            }
        }
    }
}
```

### Content
Simply edit the text content directly in the HTML files. Update:
- Business name
- Contact information
- Service descriptions
- Pricing
- Team member names and bios
- Hours of operation
- WhatsApp link (replace `https://wa.me/yournumber`)

### Images
Add your images to `assets/images/` and update the `src` attributes in HTML files.

### Fonts
Currently uses "Plus Jakarta Sans" from Google Fonts. To change:
1. Update the Google Fonts link in each HTML file
2. Update the font-family in CSS

## Navigation

The site uses a fixed header with:
- Logo/brand name
- Desktop navigation menu
- Mobile hamburger menu (auto-hides on larger screens)
- Call-to-action button

All internal links use relative paths for easy deployment.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Fast loading with optimized assets
- Minimal JavaScript for better performance
- Tailwind CSS loaded via CDN for reduced build time
- Responsive images with proper sizing

## SEO

- Semantic HTML structure
- Meta tags for descriptions
- Proper heading hierarchy
- Alt text for images
- Mobile-friendly design

## Accessibility

- WCAG 2.1 AA compliant color contrast
- Semantic HTML elements
- Keyboard navigation support
- Icon labels and descriptions
- Readable font sizes

## JavaScript Features

### Accordion Functionality
```javascript
function toggleAccordion(element) {
    // Opens/closes FAQ accordion items
}
```

### Mobile Menu Toggle
```javascript
function toggleMobileMenu() {
    // Shows/hides mobile navigation
}
```

### Smooth Scrolling
Automatic smooth scrolling for anchor links (hash navigation).

## Deployment

### Static Hosting Options
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Traditional web hosting

### Steps
1. Ensure all links are correct
2. Test all pages and links
3. Optimize images for web
4. Update contact information
5. Deploy files to your hosting

## Maintenance

### Regular Updates
- Keep browser compatibility in mind
- Update content seasonally
- Monitor links for broken references
- Update copyright year in footer

### Common Edits
- Update team photos and bios
- Modify pricing as needed
- Change opening hours
- Update contact methods

## License

This website template is available for use. Feel free to modify and customize it for your daycare business.

## Support

For technical issues or questions, refer to:
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Google Fonts](https://fonts.google.com/)

## File Size Reference

- Total size: ~150KB (without external CDN assets)
- CSS: ~8KB
- JavaScript: ~2KB
- HTML files: ~140KB combined

---

**Created for EverCare Kids Daycare**
Last Updated: 2024
