# Quick Start Guide

Get your EverCare Kids website up and running in 5 minutes!

## 1. Open the Website

### Option A: Open in Browser
Simply double-click any HTML file to open it in your default browser:
- `index.html` (Home)
- `about.html` (About)
- `services.html` (Services)
- `rates.html` (Pricing)
- `faq.html` (FAQ)

### Option B: Use a Local Server (Recommended)
Open a terminal in the project folder and run:

**Windows (PowerShell):**
```powershell
python -m http.server 8000
```

**Mac/Linux:**
```bash
python3 -m http.server 8000
```

Then visit: `http://localhost:8000`

## 2. Edit Your Content

### Update Business Name
In each HTML file, replace "EverCare Kids" with your daycare name:
```html
<div>EverCare Kids</div>  <!-- Change to your name -->
```

### Update Contact Information
Find and replace the WhatsApp link:
```html
<a href="https://wa.me/yournumber">  <!-- Replace with your WhatsApp number -->
```

### Update Team Information
In `about.html`, update team member names and descriptions in the team section.

### Update Pricing
In `rates.html`, modify the pricing and descriptions for each program:
```html
<p class="text-4xl font-bold text-primary mb-2">$1,500</p>  <!-- Change price -->
```

## 3. Add Your Images

1. Place your images in the `assets/images/` folder
2. Update the image paths in HTML files:
```html
<img src="assets/images/your-image.jpg" alt="Description">
```

**Recommended Image Sizes:**
- Hero images: 1200x600px or larger
- Team photos: 300x300px square
- Icon images: 128x128px or larger

## 4. Customize Colors (Optional)

### Using Tailwind Colors
Edit the Tailwind config in any HTML file to change the color scheme:
```javascript
"colors": {
    "primary": "#4c6455",        // Green - main color
    "secondary": "#835418",      // Brown - accent
    "tertiary": "#924c00",       // Orange - highlight
    // ... more colors
}
```

### Using CSS Variables
Edit `css/style.css`:
```css
:root {
    --primary: #4c6455;
    --secondary: #835418;
    /* ... more colors */
}
```

## 5. Test Everything

Checklist before launch:
- ✅ All links work (test navigation menu)
- ✅ Images display properly
- ✅ Mobile menu works on phone
- ✅ Forms/buttons have correct links
- ✅ Text is updated with your info
- ✅ Contact links are correct
- ✅ No broken images

## 6. Deploy Your Website

### Free Options:
1. **Netlify** (Recommended)
   - Drag & drop your folder
   - Get a free domain
   - Auto-updates

2. **GitHub Pages**
   - Push to GitHub repo
   - Enable GitHub Pages
   - Get free hosting

3. **Vercel**
   - Connect your repo
   - Auto-deploy on save

### Paid Options:
- Traditional hosting (GoDaddy, Bluehost, etc.)
- Web hosting control panels
- Your own domain + SSL

## Common Customizations

### Change Font
Update the Google Fonts link in each HTML file:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap">
```

### Update Social Media Links
Find the footer social links and update:
```html
<a href="your-instagram-url">
<a href="your-facebook-url">
```

### Add New Pages
Copy `index.html`, rename it, and:
1. Update the page title: `<title>Your Page | EverCare Kids</title>`
2. Update the navigation (add new page to all HTML files)
3. Customize the content
4. Update active link in header

### Modify Colors in Specific Elements
```html
<!-- Change text color -->
<p class="text-primary">Text in primary color</p>

<!-- Change background color -->
<div class="bg-primary">Background in primary color</div>

<!-- Change border color -->
<div class="border-primary">Border in primary color</div>
```

## Troubleshooting

### Images Not Showing?
- Check file path is correct
- Make sure file exists in `assets/images/`
- Use relative paths: `assets/images/file.jpg`

### Styling Not Working?
- Tailwind CSS loads from CDN - check internet connection
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)

### Mobile Menu Not Working?
- Check JavaScript is enabled
- Ensure `js/main.js` is in the correct folder
- Check browser console for errors

### Links Not Working?
- Use relative paths: `about.html` (not `/about.html`)
- Double-check file names (case-sensitive on Linux)

## File Checklist

Required files:
- ✅ index.html
- ✅ about.html
- ✅ services.html
- ✅ rates.html
- ✅ faq.html
- ✅ css/style.css
- ✅ js/main.js
- ✅ README.md
- ✅ .gitignore

Optional folders:
- 📁 assets/images/ (for your images)

## Next Steps

1. ✅ Open `index.html` in your browser
2. ✅ Update business name
3. ✅ Add your images
4. ✅ Update contact information
5. ✅ Customize colors (optional)
6. ✅ Test all links
7. ✅ Deploy to hosting

---

**Estimated Time:** 15-30 minutes to get fully customized!

For more details, see [README.md](README.md)
