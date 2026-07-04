# Quick Image Download Reference

## 🎯 Top 5 Images to Download First

### 1. Hero Classroom Image
**Purpose:** Homepage parallax background  
**Search:** "warm classroom children learning"  
**Best Source:** Unsplash  
**Keywords:** natural light, diverse kids, happy, warm tones  
**Size:** 1920x1200px

### 2. Outdoor Play
**Purpose:** Services/Activities section  
**Search:** "toddlers playing outdoor warm"  
**Best Source:** Pexels  
**Keywords:** sunny, playground, kids, happy  
**Size:** 1920x1200px

### 3. Close-up Activity (Hands)
**Purpose:** Card background for building/crafts  
**Search:** "children hands creative play blocks"  
**Best Source:** Unsplash  
**Keywords:** focus, warm lighting, activity, detailed  
**Size:** 600x400px

### 4. Reading/Learning
**Purpose:** Values/mission section  
**Search:** "child reading book calm environment"  
**Best Source:** Pexels  
**Keywords:** peaceful, learning, cozy, warm  
**Size:** 600x400px

### 5. Group/Diverse Kids
**Purpose:** Team/community section  
**Search:** "diverse children together happy"  
**Best Source:** Unsplash  
**Keywords:** inclusion, diversity, joy, together  
**Size:** 800x600px

---

## 📱 Direct Search Links (One-Click Search)

### Unsplash (Best Overall Quality)
- [Childcare scenes](https://unsplash.com/s/photos/childcare)
- [Toddlers playing](https://unsplash.com/s/photos/toddler-playing)
- [Classroom learning](https://unsplash.com/s/photos/classroom-children)
- [Diverse kids](https://unsplash.com/s/photos/diverse-children)
- [Warm lighting kids](https://unsplash.com/s/photos/children-warm)

### Pexels (Great Free Source)
- [Kids and play](https://www.pexels.com/search/kids%20playing/)
- [Preschool](https://www.pexels.com/search/preschool/)
- [Daycare](https://www.pexels.com/search/daycare/)
- [Happy children](https://www.pexels.com/search/happy%20children/)

### Pixabay (No Attribution Needed)
- [Children](https://pixabay.com/images/search/children/)
- [Kids playing](https://pixabay.com/images/search/kids%20playing/)
- [Preschool](https://pixabay.com/images/search/preschool/)
- [Toddler](https://pixabay.com/images/search/toddler/)

---

## 🎨 Color Filter Tips

When searching, look for images with:

✅ **Primary Green Palette:**
- Natural outdoor settings (grass, trees)
- Soft earth tones
- Natural wood toys/furniture
- Dappled sunlight

✅ **Secondary Brown/Orange:**
- Warm indoor lighting
- Wooden play structures
- Natural fabrics
- Golden hour shots

✅ **Accent Colors:**
- Toys in primary colors (red, blue, yellow)
- Soft pastels
- Natural materials
- Non-neon bright colors

---

## 📝 Sample Implementation Code

### Homepage Hero with Image

```html
<section class="parallax-section">
    <div class="parallax-bg primary-gradient" 
         style="background-image: 
                 linear-gradient(135deg, rgba(76, 100, 85, 0.5) 0%, rgba(76, 100, 85, 0.3) 100%),
                 url('assets/images/hero/classroom-warm.jpg');
                 background-size: cover;
                 background-position: center;">
    </div>
    <div class="parallax-overlay"></div>
    <div class="parallax-content">
        <h1>Where Every Child Feels at Home</h1>
        <p>Professional childcare with warmth and care</p>
    </div>
</section>
```

### Feature Card with Image

```html
<div class="card group" style="background-image: url('assets/images/cards/activities.jpg');
                               background-size: cover;
                               background-position: center;
                               height: 300px;
                               position: relative;">
    <!-- Overlay for readability -->
    <div class="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
    
    <!-- Content on top -->
    <div class="relative z-10 flex flex-col justify-end h-full p-6">
        <h3 class="text-white font-headline-md">Creative Activities</h3>
        <p class="text-white/80">Arts, crafts, and learning through play</p>
    </div>
</div>
```

### About Section with Background

```html
<section class="px-margin-mobile md:px-margin-desktop py-20" 
         style="background-image: 
                 linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)),
                 url('assets/images/backgrounds/learning-space.jpg');
                 background-size: cover;
                 background-position: center;
                 background-attachment: fixed;">
    <!-- Your content here -->
</section>
```

---

## 🖼️ Recommended Photographers/Collections

### On Unsplash:
- **Alexander Dummer** - Great kids/childcare shots
- **Ben White** - Excellent diverse children
- **MChe Lee** - Warm classroom vibes
- **Nitin Khajotia** - Educational activities
- **Olia Gozha** - Family moments

### On Pexels:
- **Negative Space** - Quality lifestyle
- **Life of Pix** - Free professional quality
- **Pixabay Contributors** - Diverse catalog

---

## 📊 Image Dimensions Cheat Sheet

| Use Case | Dimensions | Aspect Ratio |
|----------|-----------|--------------|
| Hero/Parallax | 1920x1200 | 16:10 |
| Cards | 600x400 | 3:2 |
| Square Cards | 500x500 | 1:1 |
| Mobile Banner | 768x400 | 19:10 |
| Thumbnail | 300x300 | 1:1 |
| Background | 1920x1080 | 16:9 |

---

## ⚡ Quick Start Steps

1. **Visit Unsplash.com**
2. **Search:** "warm classroom children happy"
3. **Download:** Full size (1920px+)
4. **Save to:** `evercare-kids/assets/images/hero/`
5. **Add to HTML:** Use code examples above

**Time needed:** 5-10 minutes to gather 5-10 great images

---

## 🎯 Specific Search Queries (Copy & Paste Ready)

**Paste these directly into Unsplash/Pexels search:**

```
warm classroom children learning happy
toddlers playing outdoor sunlight natural
diverse children playing together joy
children hands creative blocks building
child reading book warm cozy environment
group kids diverse smiling together
preschool activity playing warm light
children laughing outdoor playground
kids painting art colorful
hands on learning children focused
```

---

## 💡 Pro Implementation Tips

### Overlay Blend Modes
```css
/* Subtle overlay */
background-blend-mode: multiply;

/* Lighter blend */
background-blend-mode: screen;

/* Balanced blend */
background-blend-mode: overlay;

/* Color overlay */
background-blend-mode: color-dodge;
```

### Gradient Overlay for Text
```html
<div style="background-image: 
            linear-gradient(to right, 
                          rgba(0,0,0,0.7) 0%,
                          rgba(0,0,0,0.2) 100%),
            url('image.jpg');">
</div>
```

### Responsive Image Loading
```css
@media (max-width: 768px) {
    .parallax-bg {
        background-image: url('assets/images/mobile-classroom.jpg');
    }
}
```

---

## ✅ Checklist Before Using Images

- [ ] Downloaded from royalty-free source
- [ ] Compressed/optimized (< 300KB)
- [ ] Correct dimensions for placement
- [ ] Warm color palette matches site
- [ ] Shows diverse representation
- [ ] Child-appropriate content
- [ ] Clear, not cluttered backgrounds
- [ ] Tested on mobile & desktop

---

## 🚀 Next Steps

1. **Download these 5 images first:**
   - [ ] Warm classroom (hero)
   - [ ] Outdoor play (activities)
   - [ ] Hands activity (cards)
   - [ ] Reading moment (values)
   - [ ] Diverse group (community)

2. **Organize in folders:**
   ```
   assets/images/
   ├── hero/
   ├── cards/
   ├── backgrounds/
   └── team/
   ```

3. **Compress images** using TinyPNG.com

4. **Implement** using code examples above

5. **Test** on mobile and desktop

---

**Your website will look 10x better with these professional, warm, welcoming childcare images!** 🎉
