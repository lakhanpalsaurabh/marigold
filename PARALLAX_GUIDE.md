# Parallax Website Guide

Your website is now ready for parallax scrolling effects! The parallax system is built-in and automatically activates when you add parallax sections to your pages.

## How Parallax Works

When users scroll, background layers move at different speeds than the foreground content, creating a stunning depth effect. This makes your website feel more modern and engaging.

## HTML Structure

To add a parallax section to any page, use this structure:

```html
<section class="parallax-section">
    <!-- Parallax background layer (moves slower than scroll) -->
    <div class="parallax-bg primary-gradient"></div>
    
    <!-- Optional overlay for better text contrast -->
    <div class="parallax-overlay"></div>
    
    <!-- Content that stays in place -->
    <div class="parallax-content">
        <h1>Your Heading Here</h1>
        <p>Your description text goes here</p>
        <a href="#" class="btn btn-primary">Call to Action</a>
    </div>
</section>
```

## Background Color Options

Choose from these parallax background styles:

### Gradient Backgrounds
- `.parallax-bg.primary-gradient` - Green gradient
- `.parallax-bg.secondary-gradient` - Brown/orange gradient
- `.parallax-bg.tertiary-gradient` - Orange gradient
- `.parallax-bg.dark` - Dark overlay gradient

### Example: Multiple Sections

```html
<!-- Hero Section -->
<section class="parallax-section">
    <div class="parallax-bg primary-gradient"></div>
    <div class="parallax-overlay"></div>
    <div class="parallax-content">
        <h1>Where Every Child Feels at Home</h1>
        <p>Premium daycare with safety, education, and unconditional care</p>
        <a href="about.html" class="btn btn-primary">Learn More</a>
    </div>
</section>

<!-- Services Section -->
<section class="parallax-section">
    <div class="parallax-bg secondary-gradient"></div>
    <div class="parallax-overlay"></div>
    <div class="parallax-content">
        <h1>Our Services</h1>
        <p>Quality care for infants, toddlers, and preschoolers</p>
    </div>
</section>

<!-- Regular Content Section -->
<section class="px-margin-mobile md:px-margin-desktop py-20">
    <!-- Your normal content here -->
</section>

<!-- Another Parallax Section -->
<section class="parallax-section">
    <div class="parallax-bg tertiary-gradient"></div>
    <div class="parallax-overlay"></div>
    <div class="parallax-content">
        <h1>Join Our Family</h1>
        <p>Contact us today to schedule a tour</p>
        <a href="contact.html" class="btn btn-primary">Get in Touch</a>
    </div>
</section>
```

## CSS Classes Reference

### Container
- `.parallax-section` - Full-height section with flex layout

### Background
- `.parallax-bg` - Background layer (moves at different speed)
- `.parallax-bg.primary-gradient` - Green gradient
- `.parallax-bg.secondary-gradient` - Brown gradient
- `.parallax-bg.tertiary-gradient` - Orange gradient
- `.parallax-bg.dark` - Dark overlay

### Content
- `.parallax-content` - Content wrapper (centered, white text)
- `.parallax-overlay` - Darkening overlay for better readability

### Animation
- `.floating-element` - Makes elements float up and down
- `.delay-1`, `.delay-2`, `.delay-3` - Animation delays

## JavaScript Integration

The parallax system is automatically initialized when your page loads. The `ParallaxManager` class handles all parallax calculations:

```javascript
// Access the parallax manager
window.parallaxManager

// Manually reinitialize if you add elements dynamically
window.parallaxManager.reinitialize()

// The manager automatically detects and updates all .parallax-bg elements
```

## Performance Tips

1. **Use Fixed Backgrounds**: The parallax effect uses `background-attachment: fixed`, which is optimized by modern browsers
2. **Limit Parallax Sections**: 3-5 parallax sections per page gives the best effect
3. **Optimize Images**: Keep background images under 500KB
4. **Mobile Friendly**: Parallax automatically disables on mobile (uses scroll instead) for better performance

## Advanced Customization

### Change Parallax Speed

Edit the speed multiplier in `js/main.js`:
```javascript
const speed = 0.5 + (index * 0.1); // Change 0.5 for slower/faster effect
```

- Lower values (0.3) = slower, more dramatic parallax
- Higher values (0.8) = faster, subtle effect
- 0.5 = default (good balance)

### Add Custom Background Images

```html
<div class="parallax-bg" style="background-image: url('path/to/image.jpg');"></div>
```

### Custom Text Colors

```html
<div class="parallax-content" style="color: #your-color;">
    <h1>Custom Color Text</h1>
</div>
```

### Disable Text Shadow

```html
<div class="parallax-content" style="text-shadow: none;">
    <h1>Clear Text</h1>
</div>
```

## Browser Support

Parallax works perfectly on:
- ✅ Chrome/Edge 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Mobile Chrome & Firefox
- ✅ iOS Safari (using scroll method)

## Example: Convert Your Homepage

Here's how to convert your current `index.html` to use parallax:

**Replace the current hero section with:**

```html
<main class="pt-0">
    <!-- Parallax Hero Section -->
    <section class="parallax-section">
        <div class="parallax-bg primary-gradient"></div>
        <div class="parallax-overlay"></div>
        <div class="parallax-content">
            <h1>Where Every Child Feels at Home</h1>
            <p>We create a nurturing environment where children learn, grow, and thrive. Our premium daycare combines safety, education, and unconditional care.</p>
            <a href="about.html" class="bg-primary text-on-primary px-8 py-4 rounded-full font-label-md hover:scale-105 transition-all shadow-lg shadow-primary/20">Learn More</a>
        </div>
    </section>

    <!-- Keep your existing sections -->
    <section class="px-margin-mobile md:px-margin-desktop py-20 text-center max-w-4xl mx-auto">
        <!-- Your existing content -->
    </section>
</main>
```

## Troubleshooting

### Parallax not working?
1. Make sure `.parallax-bg` div is inside `.parallax-section`
2. Check browser console for errors (F12)
3. Verify `js/main.js` is loaded and ParallaxManager initialized

### Text not visible?
1. Add `.parallax-overlay` div between background and content
2. Adjust overlay opacity in CSS if needed
3. Change text color or add `text-shadow`

### Too slow/fast?
1. Adjust `speed` value in ParallaxManager (lower = slower)
2. Try values between 0.3 and 0.8

### Performance issues?
1. Reduce number of parallax sections
2. Optimize background images (compress)
3. Remove unnecessary animations

---

Start adding parallax sections to your pages and watch your website come alive! 🚀
