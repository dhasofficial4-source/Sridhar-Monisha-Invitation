# Wedding Invitation Website - Setup Guide

## Quick Start

### Step 1: Folder Structure
Create this folder structure for your website:

```
wedding-invitation/
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── hero.jpeg
    ├── traditional.jpeg
    ├── dance.jpeg
    ├── silhouette.jpeg
    ├── sunset-wide.jpeg
    ├── sunset-portrait.jpeg
    ├── rain.jpeg
    ├── portrait.jpeg
    ├── beach.jpeg
    ├── corridor.jpeg
    ├── boat.jpeg
    ├── umbrella.jpeg
    ├── garden.jpeg
    ├── solo.jpeg
    └── location-qr.jpg
```

### Step 2: Add Your Images
Place all your wedding photos in the `/assets/` folder with the exact filenames listed above.

**Image Requirements:**
- Format: JPEG or PNG
- Hero image: 1920x1080px or larger (landscape)
- Portrait photos: 800x1000px+ (4:5 ratio for gallery)
- QR code: Square format, min 200x200px

### Step 3: Deploy

#### Option A: Local Testing
1. Copy all files to a folder on your computer
2. Open `index.html` in your web browser
3. All features will work locally

#### Option B: Web Hosting
1. Upload to any web hosting service (Netlify, Vercel, etc.)
2. Ensure folder structure is maintained
3. Set `index.html` as default page
4. Visit your domain in browser

#### Option C: Share as Link
- GitHub Pages (free)
- Netlify Drag & Drop (free)
- Vercel (free)
- Firebase Hosting (free tier available)

---

## Customization Guide

### Change WhatsApp Number
In `script.js`, find this line (around line 102):

```javascript
const phoneNumber = '917503335593';
```

Replace with your phone number (without +):
```javascript
const phoneNumber = 'YOUR_PHONE_NUMBER_HERE';
```

### Change Wedding Date/Time
In `script.js`, find this line (around line 4):

```javascript
const wedding = new Date('2026-09-13T07:30:00+05:30').getTime();
```

Change to your wedding date:
```javascript
const wedding = new Date('YYYY-MM-DDTHH:MM:SS+05:30').getTime();
```

**Example:** For 25th December 2026 at 6:00 PM IST:
```javascript
const wedding = new Date('2026-12-25T18:00:00+05:30').getTime();
```

### Change Venue Location
In `index.html`, find all instances of:
```html
href="https://www.google.com/maps/place/SPS+Mahal/..."
```

Replace with your venue's Google Maps link.

### Update Venue Details
Find in `index.html`:
```html
<h2>SPS<br /><i>Mahal</i></h2>
<p>Periyakollappadi<br />Cuddalore — 607402</p>
```

Update with your venue name and address.

### Change Event Times
Find the event cards section:

**Reception:**
```html
<p class="event-card__date">12 September 2026</p>
<p class="event-card__time">6:00 PM — 9:00 PM</p>
```

**Wedding:**
```html
<p class="event-card__date">13 September 2026</p>
<p class="event-card__time">7:30 AM — 9:00 AM</p>
<p class="event-card__note">Muhurtham</p>
```

### Change Couple Names
Search for "Sridhar & Monishha" and replace throughout:
- In `index.html` title
- Hero section h1
- Meta descriptions
- Footer text

### Change Copyright
In `index.html` and `styles.css`, find:
```
Copyright © error_studio
```

Replace with your studio name.

---

## Features Explained

### 📊 Countdown Timer
- Automatically calculates days, hours, minutes, seconds
- Updates every second
- Shows "000 Days" when wedding date is reached
- No configuration needed if date is correct

### 📸 Gallery Animations
- Photos slide in from bottom when scrolling into view
- Staggered timing for smooth sequential entrance
- Hover effect: photos zoom slightly on mouse over
- Fully responsive (2-3 columns on desktop, 2 on tablet, 1 on mobile)

### 📱 RSVP Form
**Form Validation:**
- Name: Required (text)
- Number of Guests: Required (number)
- Attendance: Required (dropdown - Yes/No/Maybe)
- Message: Optional (textarea)

**WhatsApp Integration:**
1. User fills form
2. Clicks "SEND RSVP"
3. WhatsApp opens automatically
4. Message is pre-formatted with all info
5. Guest can review and send message
6. Your phone receives RSVP notification

### 🌙 Vignette Effect
- Slide 2 has black edge fade effect
- Creates dramatic focus on couple's photo
- Automatic on all screen sizes

### 🎯 Hero Section
- Subject (couple's names) prominently displayed
- Date shows above names
- Quote at top of slide
- Elements positioned at bottom for clean look

---

## Troubleshooting

### Images Not Loading
**Problem:** Photos not showing
**Solution:** 
- Check file names match exactly (case-sensitive)
- Ensure all files are in `/assets/` folder
- Verify file extensions (.jpeg, .jpg, .png)

### WhatsApp Not Opening
**Problem:** SEND RSVP button doesn't work
**Solution:**
- Check phone number format (numbers only, no +)
- Ensure 91 prefix for India numbers
- Test on a mobile device first
- Check internet connection

### Countdown Shows Wrong Time
**Problem:** Timer not accurate
**Solution:**
- Update date in `script.js`
- Check timezone offset (+05:30 for IST)
- Clear browser cache
- Use 24-hour format for time

### Animations Not Smooth
**Problem:** Jerky or stuttering animations
**Solution:**
- Close other browser tabs
- Update browser to latest version
- Disable browser extensions
- Check internet speed for asset loading

### Mobile Layout Issues
**Problem:** Content not centered on phone
**Solution:**
- Use modern browser (Chrome, Safari, Firefox)
- Clear browser cache
- Check viewport meta tag in HTML
- Test in different mobile browsers

---

## Performance Tips

### Image Optimization
- Compress images before uploading
- Use JPG for photos (smaller than PNG)
- Consider WebP format for better compression
- Recommended sizes:
  - Hero: 150-200KB
  - Gallery: 50-100KB each
  - Total site: Under 5MB

### Hosting Tips
- Use CDN for faster delivery
- Enable gzip compression
- Set up caching headers
- Use image optimization services

### Mobile Optimization
- Test on actual devices
- Clear cache before testing
- Test with slow 4G network
- Check battery usage

---

## Sharing the Invitation

### Method 1: Direct Link
Share the website URL via:
- WhatsApp message
- Email
- Facebook/Instagram bio
- SMS text

### Method 2: QR Code
Generate QR code for website URL:
1. Visit qr-code-generator.com
2. Paste your website URL
3. Generate QR code
4. Print or share digitally

### Method 3: Social Media
Share link with caption:
```
🎉 You're invited! 
Join us as Sridhar & Monishha get married
13 September 2026
Save the date & RSVP now! 💕
[Link to website]
```

---

## Browser Compatibility

### Fully Supported
- Chrome (latest 2 versions)
- Safari (latest 2 versions)
- Firefox (latest 2 versions)
- Edge (latest 2 versions)

### Mobile Browsers
- iOS Safari (11+)
- Android Chrome (latest)
- Samsung Internet (latest)

### Older Browsers
- Some animations may not work
- Form still functional
- WhatsApp integration works
- Recommend updating browser

---

## Security & Privacy

### Data Handling
- No data stored on server
- Form submissions go to WhatsApp only
- No analytics or tracking
- GDPR compliant

### Guest Information
- Only shared with WhatsApp number configured
- No cloud storage
- No email capture
- Guest control of messaging

---

## Maintenance

### Regular Checks
- Test countdown timer monthly
- Verify WhatsApp number still works
- Check for broken links
- Update gallery if needed

### Post-Wedding
- Add wedding recap photos
- Share thank you message
- Celebrate with guests
- Archive photos

---

## Support & Help

### Common Questions

**Q: Can I change colors?**
A: Yes! Edit `styles.css` CSS variables at the top.

**Q: How do I add more photos to gallery?**
A: Add images to `/assets/` and update HTML with new `<figure>` tags.

**Q: Can multiple people receive RSVPs?**
A: Currently goes to one number. For multiple, create forwarding.

**Q: Will it work on WhatsApp Web?**
A: Yes! Works on all WhatsApp platforms.

---

## Checklist Before Going Live

- [ ] All images placed in `/assets/` folder
- [ ] Wedding date updated in `script.js`
- [ ] WhatsApp number updated
- [ ] Venue details corrected
- [ ] Couple names updated throughout
- [ ] Event times verified
- [ ] Tested on desktop
- [ ] Tested on mobile
- [ ] Tested on tablet
- [ ] WhatsApp form works
- [ ] All links functional
- [ ] Copyright updated
- [ ] Link shared with guests

---

## Need Help?

For technical issues:
1. Check browser console (F12 key)
2. Look for error messages
3. Try different browser
4. Clear cache and cookies
5. Restart browser

---

**Enjoy your wedding invitation website!** 🎉💕

**© error_studio**
