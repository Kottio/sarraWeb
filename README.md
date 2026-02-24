# Sarra Portfolio Website

Minimalist personal portfolio for cultural event coordination, communication, and scenic projects.

## Structure

```
/
├── index.html          # Main HTML
├── css/
│   └── style.css       # All styles
├── js/
│   └── main.js         # Minimal interactions
├── images/
│   ├── sarra-portrait.jpg    # Hero portrait (PHOTO SARRA 1)
│   ├── projects/             # Project images
│   │   ├── unilive-1.jpg     # Festival Unilive 1
│   │   ├── unilive-2.jpg     # Festival Unilive 2
│   │   ├── unilive-3.jpg     # Festival Unilive 3
│   │   ├── tejido-1.jpg      # Tejido Conectivo 1
│   │   ├── tejido-2.jpg      # Tejido Conectivo 2
│   │   ├── tejido-3.jpg      # Tejido Conectivo 3
│   │   ├── tejido-4.jpg      # Tejido Conectivo 4
│   │   ├── tejido-5.jpg      # Tejido Conectivo 5
│   │   ├── venturelab-1.jpg  # Venturelab 1
│   │   ├── kenjo-1.jpg       # Kenjo 1
│   │   ├── kenjo-2.jpg       # Kenjo 2
│   │   ├── kenjo-3.jpg       # Kenjo 3
│   │   ├── visium-1.jpg      # Visium 1
│   │   ├── visium-2.jpg      # Visium 2
│   │   └── visium-3.jpg      # Visium 3
│   └── logos/                # Partner logos
│       ├── logo-1.png
│       ├── logo-2.png
│       └── ...
└── assets/
    └── (resume, etc.)
```

## Image Recommendations

- **Portrait**: 800x1000px minimum, 3:4 aspect ratio, JPG
- **Project images**: 1200x900px, 4:3 aspect ratio, JPG
- **Logos**: PNG with transparency, ~200px height

## Deployment to S3

1. Create an S3 bucket with static website hosting enabled
2. Set `index.html` as the index document
3. Upload all files:
   ```bash
   aws s3 sync . s3://your-bucket-name --delete --exclude ".git/*" --exclude "README.md"
   ```

4. For HTTPS + custom domain:
   - Create CloudFront distribution
   - Point to S3 website endpoint
   - Configure Route 53 or your DNS

## Customization

### Update email
In `index.html`, find the contact section and change:
```html
<a href="mailto:hola@sarra.es" ...>
```

### Update social links
In the footer, update LinkedIn and Instagram URLs.

### Update testimonials
Find the testimonials section and replace placeholder text with real quotes.

### Colors
Edit `css/style.css` and modify the CSS custom properties at the top:
```css
:root {
    --color-bg: #FAFAF8;
    --color-text: #2C2C2C;
    /* ... */
}
```

## Browser Support

- Chrome, Firefox, Safari, Edge (latest 2 versions)
- Responsive: mobile, tablet, desktop
- Reduced motion support for accessibility
