# Royalty-Free Childcare Images Guide

## Best Free Image Sources

### Premium Platforms (Highest Quality)
1. **Unsplash** (https://unsplash.com)
   - 100% free, high resolution
   - No credit required
   - Excellent childcare/family content

2. **Pexels** (https://www.pexels.com)
   - Free stock photos
   - Great quality, diverse content
   - Can filter by color

3. **Pixabay** (https://pixabay.com)
   - Free for commercial use
   - Large childcare collection
   - No attribution needed

4. **Freepik** (https://www.freepik.com)
   - Free tier available
   - Illustrations and photos
   - Color filtering available

5. **Canva** (https://www.canva.com/media)
   - Free stock photos
   - Easy to customize
   - Good for color-matched images

## Image Search Keywords

### For Your Color Palette (Green, Brown, Orange tones)

Search these exact terms on free image sites:

**Warm/Earthy Tones (Match your palette):**
- "happy children playing warm lighting"
- "toddlers learning natural light"
- "kids in daycare warm colors"
- "children playing outdoor daycare"
- "family diverse children smiling"
- "kids building blocks warm"
- "toddler learning play mat"
- "nursery children happy moments"
- "preschool children colorful toys"
- "kids creative play warm"

**Specific Activities:**
- "children painting art class"
- "kids singing together"
- "toddlers playing with toys"
- "children reading books"
- "kids playing with blocks"
- "children cooking kitchen"
- "outdoor play children"
- "music class children"
- "arts crafts children"
- "playground children play"

**Ambiance (Soft, Warm):**
- "children laughing joy"
- "kids happy moments close-up"
- "children classroom learning"
- "diverse kids together"
- "children friendship moments"
- "safe childcare environment"

## Recommended Images to Download

### Hero/Parallax Background Images (High Impact)
1. **Warm Classroom Scene**
   - Search: "cheerful classroom children learning"
   - Use for: Hero section background
   - Best on: Primary gradient parallax

2. **Diverse Children Playing**
   - Search: "diverse children playing together outdoor"
   - Use for: Services section
   - Best on: Secondary gradient parallax

3. **Hands-on Activity**
   - Search: "children hands creative play"
   - Use for: Activities/Programs section
   - Best on: Tertiary gradient parallax

4. **Warm Family Moment**
   - Search: "happy children caregiver warm"
   - Use for: About section
   - Best on: Primary gradient

5. **Learning Together**
   - Search: "toddlers learning environment natural light"
   - Use for: Features/Benefits section
   - Best on: Background div

### Specific Scene Images

**For Cards/Divs (Square 1:1 ratio):**
- Children painting (primary colors with green tones)
- Kids building blocks (organized, warm lighting)
- Group playing outside (natural daylight)
- One-on-one reading time (warm, intimate)
- Musical instruments children (bright but soft)
- Eating healthy snacks (fresh, natural)

**Tip:** Look for images with:
- Warm natural lighting
- Children smiling/happy
- Clean, uncluttered backgrounds
- Diverse representation
- 2-4 kids maximum (not overwhelming)

## How to Use Images on Your Site

### Option 1: Parallax Background Images

```html
<section class="parallax-section">
    <div class="parallax-bg primary-gradient" 
         style="background-image: url('assets/images/classroom-warm.jpg'); 
                 background-blend-mode: overlay;"></div>
    <div class="parallax-overlay"></div>
    <div class="parallax-content">
        <h1>Your Title</h1>
        <p>Your description</p>
    </div>
</section>
```

### Option 2: CSS Background Images

```css
.parallax-bg {
    background-image: url('assets/images/childcare-scene.jpg');
    background-blend-mode: multiply; /* Blends with gradient */
    background-size: cover;
    background-position: center;
}

.parallax-bg.primary-gradient {
    background-image: linear-gradient(135deg, rgba(76, 100, 85, 0.5) 0%, rgba(76, 100, 85, 0.3) 100%),
                      url('assets/images/warm-classroom.jpg');
}
```

### Option 3: Hero Card Images

```html
<div class="card" style="background-image: url('assets/images/kids-painting.jpg'); 
                         background-size: cover; 
                         height: 300px;
                         position: relative;">
    <div class="absolute inset-0 bg-black/30"></div>
    <div class="relative z-10 p-6">
        <h3>Our Activities</h3>
    </div>
</div>
```

## File Organization

Create this folder structure:

```
evercare-kids/
├── assets/
│   └── images/
│       ├── hero/
│       │   ├── classroom-warm.jpg
│       │   ├── children-playing-outdoor.jpg
│       │   └── diverse-group.jpg
│       ├── cards/
│       │   ├── painting-activity.jpg
│       │   ├── block-building.jpg
│       │   ├── reading-time.jpg
│       │   └── music-class.jpg
│       ├── backgrounds/
│       │   ├── warm-classroom.jpg
│       │   ├── nature-play.jpg
│       │   └── learning-space.jpg
│       └── team/
│           ├── sarah-director.jpg
│           ├── emily-teacher.jpg
│           └── staff-group.jpg
```

## Image Optimization Tips

### File Size
- Use JPG for photos (better compression)
- Use PNG for graphics/illustrations
- Compress images: TinyPNG.com or ImageOptim
- Target: 100-300KB per image for web

### Dimensions
- **Hero/Parallax**: 1920x1080px or larger
- **Card images**: 600x400px (4:3 ratio)
- **Square cards**: 500x500px (1:1 ratio)
- **Mobile**: Include responsive sizes

### CSS for Responsive Images

```css
.parallax-bg {
    background-image: url('assets/images/hero.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}

/* Mobile optimization */
@media (max-width: 768px) {
    .parallax-bg {
        background-attachment: scroll; /* Disable parallax on mobile */
    }
}
```

## Color-Matching Tips

When selecting images, look for:

✅ **Warm Color Palette:**
- Green tones (matching your primary)
- Beige/tan backgrounds
- Natural wood colors
- Soft orange accents

❌ **Avoid:**
- Bright neon colors
- Dark gloomy lighting
- Industrial/sterile look
- Cold blue tones

✅ **Lighting:**
- Natural daylight
- Golden hour (warm)
- Soft indoor lighting
- No harsh shadows

## Specific Recommendations

### From Unsplash.com

Search these exact queries:
- "cheerful toddlers playing" by Alexander Dummer
- "children learning colorful" by Nitin Khajotia
- "diverse kids school" by Ben White
- "outdoor play children" by Anna Kolosyuk
- "happy classroom moments" by MChe Lee

### From Pexels.com

- Search: "kids" - Filter by warm colors
- Search: "daycare"
- Search: "preschool"
- Filter by "warm" color tone

### From Pixabay.com

- "children playing together"
- "learning environment"
- "happy kids outdoor"
- "diverse family"

## Implementation Guide

### Step 1: Download Images
1. Visit Unsplash/Pexels/Pixabay
2. Search using keywords above
3. Download high-res versions
4. Save to `assets/images/` folder

### Step 2: Optimize Images
```bash
# Using ImageMagick (command line)
convert input.jpg -quality 85 -resize 1920x1080 output.jpg

# Or use online: TinyPNG.com
```

### Step 3: Add to Website

**For Parallax Sections:**
```html
<section class="parallax-section">
    <div class="parallax-bg primary-gradient" 
         style="background-image: url('assets/images/classroom-warm.jpg');"></div>
    <div class="parallax-overlay"></div>
    <div class="parallax-content">
        <h1>Welcome to EverCare Kids</h1>
    </div>
</section>
```

**For Card Backgrounds:**
```html
<div class="card" style="background-image: url('assets/images/cards/painting.jpg');
                         background-size: cover;
                         background-position: center;
                         height: 300px;">
    <!-- Content -->
</div>
```

### Step 4: Add Blur Overlay (for Text Readability)

```css
.card-with-image {
    background-image: 
        linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
        url('assets/images/card-image.jpg');
    background-size: cover;
    background-position: center;
}
```

## Quick Links to Direct Search

Click these pre-filled searches:

1. **Unsplash - Childcare**
   https://unsplash.com/napi/search/photos?query=childcare+happy+children

2. **Pexels - Kids**
   https://www.pexels.com/search/kids%20playing/

3. **Pixabay - Children**
   https://pixabay.com/images/search/children/

4. **Freepik - Daycare**
   https://www.freepik.com/search?query=daycare+children

## Example Implementation

Here's a complete parallax section with background image:

```html
<section class="parallax-section">
    <div class="parallax-bg primary-gradient" 
         style="background-image: 
                 linear-gradient(135deg, rgba(76, 100, 85, 0.5) 0%, rgba(76, 100, 85, 0.3) 100%),
                 url('assets/images/hero/warm-classroom.jpg');
                 background-size: cover;
                 background-position: center;
                 background-attachment: fixed;">
    </div>
    <div class="parallax-overlay"></div>
    <div class="parallax-content">
        <h1>Where Every Child Feels at Home</h1>
        <p>Professional childcare with heart and warmth</p>
    </div>
</section>
```

## Attribution & Licensing

**All recommended sources are:**
- ✅ Free for commercial use
- ✅ No attribution required
- ✅ Can modify and resize
- ✅ Can use on published websites

**However, it's nice to credit:**
```html
<!-- Optional credit in footer -->
<p>Images from Unsplash, Pexels, and Pixabay</p>
```

## Pro Tips

1. **Consistency**: Use 3-5 images with similar warm color palette
2. **Diversity**: Include images showing different ethnicities
3. **Quality**: Always download the highest resolution available
4. **Optimization**: Compress all images before uploading
5. **Mobile**: Test images look good on phones too
6. **Overlay**: Always use semi-transparent overlay for text readability
7. **Blend Modes**: Experiment with `multiply`, `overlay`, `screen` for better blending

---

**You're ready to download and enhance your website with beautiful, professional childcare imagery!** 🎉

Start with these 5 key images:
1. Warm classroom scene (hero)
2. Children playing outdoor (activities)
3. Diverse kids together (team)
4. Reading/learning moment (values)
5. Group playing (community)
