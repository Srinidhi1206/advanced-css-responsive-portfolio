# Accessible Portfolio Website

A modern, fully accessible personal portfolio website built with semantic HTML5, WCAG 2.1 AA compliance, and accessibility best practices.

## Overview

This project demonstrates how to build a professional portfolio website that adheres strictly to modern web accessibility standards while maintaining excellent performance and SEO optimization. The website is designed to achieve a perfect 100 score on Lighthouse Accessibility and SEO audits.

## Features

### 🎯 Accessibility Features

- **Semantic HTML5 Structure**: Uses proper semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) for meaningful document structure
- **WCAG 2.1 AA Compliance**: Meets all Level AA accessibility guidelines
- **ARIA Labels and Roles**: Comprehensive ARIA implementation for screen reader users
  - `aria-label` for icon buttons and links
  - `aria-current` for current page navigation
  - `aria-expanded` for collapsible sections
  - `aria-describedby` for form help text
  - `aria-required` for required form fields
  - `aria-invalid` for form validation
  - `aria-pressed` for toggle buttons
  - `role` attributes for custom components

### ⌨️ Keyboard Navigation

- **Tab Navigation**: Full keyboard navigation support throughout the entire site
- **Focus Indicators**: Clear, visible focus indicators (3px outline) on all interactive elements
- **Skip Links**: "Skip to main content" link at the top for keyboard users
- **Keyboard Shortcuts**: 
  - Enter/Space for button activation
  - Arrow keys for FAQ accordion navigation
  - Escape to close mobile menu

### 📱 Responsive Design

- **Mobile-First Approach**: Optimized for all screen sizes
- **Touch-Friendly**: Appropriately sized touch targets (min 44x44px)
- **Flexible Layout**: CSS Grid and Flexbox for responsive layouts
- **Adaptive Navigation**: Mobile menu with accessible hamburger button

### 🔍 SEO Optimization

- **Meta Tags**: Comprehensive meta tags for search engines
  - `<meta name="description">` for all pages
  - `<meta name="keywords">` for relevant keywords
  - `<meta name="viewport">` for responsive design
  - Open Graph meta tags for social sharing
  - Theme color meta tags
  
- **Structured Data**: Semantic markup that helps search engines understand content
- **Accessible Page Titles**: Descriptive titles for each page
- **Alt Text**: Descriptive alt text for all images
- **Readable URLs**: Clean, descriptive URL structure

### 🎨 Visual Accessibility

- **High Contrast**: Text meets WCAG AA contrast requirements (4.5:1 for normal text)
- **Color Independence**: Information is not conveyed through color alone
- **Reduced Motion Support**: Respects `prefers-reduced-motion` media query
- **High Contrast Mode**: Support for Windows High Contrast mode
- **Font Sizing**: Scalable fonts that respect user preferences

### 📋 Form Accessibility

The contact form includes extensive accessibility features:

- **Proper Label Association**: All form fields have associated labels
- **Error Messages**: Accessible error messages with ARIA live regions
- **Field Instructions**: Clear instructions and help text for complex fields
- **Required Field Indicators**: Visual and accessible indicators for required fields
- **Validation**: Real-time validation with screen reader announcements
- **Keyboard Navigation**: Tab through all form controls in logical order
- **Consent Checkbox**: Clear consent messaging for data collection

## File Structure

```
thiranex/
├── index.html           # Home page
├── about.html           # About page with experience and education
├── projects.html        # Projects portfolio page
├── contact.html         # Contact page with accessible form
├── styles.css           # Comprehensive CSS with accessibility features
├── script.js            # Interactive features and enhancements
└── README.md            # This file
```

## Pages

### Home (index.html)
- Featured projects showcase
- Skills overview
- Call-to-action section
- SEO-optimized metadata

### About (about.html)
- Professional biography
- Timeline of experience
- Education history
- Quick facts sidebar

### Projects (projects.html)
- Full project portfolio with filtering
- Project categories: Web Development, Design, Accessibility
- Project details and technology tags
- Responsive project grid

### Contact (contact.html)
- Fully accessible contact form
- Contact information
- FAQ section with accordion
- Multiple contact methods

## Accessibility Checklist

✅ **Structure & Semantics**
- [x] Proper semantic HTML5 tags
- [x] Logical heading hierarchy (h1-h3)
- [x] Meaningful link text
- [x] Proper list markup

✅ **Navigation & Orientation**
- [x] Skip links present
- [x] Clear navigation structure
- [x] Consistent navigation across pages
- [x] Breadcrumbs or page indicators
- [x] Mobile menu accessibility

✅ **Forms & Input**
- [x] Labels associated with form controls
- [x] Required field indicators
- [x] Error messages with ARIA live regions
- [x] Tab order is logical
- [x] Form instructions provided

✅ **Color & Contrast**
- [x] Text contrast >= 4.5:1 (AA standard)
- [x] Color not sole means of conveying info
- [x] Focus indicators visible
- [x] Reduced motion support

✅ **Media & Images**
- [x] All images have descriptive alt text
- [x] Decorative images marked as such
- [x] Video captions (when applicable)

✅ **Screen Reader Support**
- [x] ARIA labels for buttons
- [x] ARIA live regions for dynamic content
- [x] Role attributes for custom components
- [x] Meaningful page titles

✅ **Keyboard Support**
- [x] All functionality keyboard accessible
- [x] Visible focus indicators
- [x] No keyboard traps
- [x] Logical tab order

## CSS Features

### CSS Variables
The stylesheet uses CSS custom properties for easy theming:
- Color scheme variables
- Typography variables
- Spacing variables
- Border radius
- Transitions

### Responsive Breakpoints
- Mobile: < 480px
- Tablet: < 768px
- Desktop: >= 1200px

### Accessibility Classes
- `.sr-only`: Screen reader only content
- `.skip-link`: Skip to main content link
- High contrast mode support
- Reduced motion support

## JavaScript Features

### Interactive Components

**Mobile Menu**
- Toggle functionality with `aria-expanded`
- Click-outside detection
- Automatic close on link click

**Form Validation**
- Real-time field validation
- Accessible error messages
- Form status announcements

**FAQ Accordion**
- Click to toggle answers
- Arrow key navigation (Up/Down)
- Enter/Space activation
- Automatic closing of other items

**Project Filter**
- Category-based filtering
- Button state management
- Screen reader announcements

**Keyboard Navigation**
- Escape key closes mobile menu
- Smooth scroll for anchor links
- Focus management

**Dark Mode Detection**
- Respects system preferences
- Uses `prefers-color-scheme` media query

## Testing for Accessibility

### Lighthouse Audit
To test accessibility with Google Lighthouse:
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Select "Accessibility" and "SEO"
4. Run audit
5. Target: 100/100 on both metrics

### Screen Reader Testing
Test with:
- **Windows**: NVDA (free) or JAWS
- **macOS/iOS**: VoiceOver (built-in)
- **Android**: TalkBack (built-in)

### Keyboard Navigation
1. Disable mouse
2. Tab through entire page
3. Verify logical tab order
4. Test all interactive elements
5. Verify no keyboard traps

### Color Contrast
1. Use WebAIM Contrast Checker
2. Test text against background
3. Target: 4.5:1 for normal text (AA)
4. Target: 3:1 for large text (AA)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Performance Optimizations

- Minimal CSS (external stylesheet loaded once)
- Optimized JavaScript (vanilla JS, no dependencies)
- Image optimization (inline SVGs for icons)
- No render-blocking resources
- Efficient DOM queries with caching

## Best Practices Implemented

✅ **HTML Best Practices**
- Valid HTML5
- Proper DOCTYPE
- Language attribute on html element
- Character encoding declared
- Responsive viewport meta tag

✅ **CSS Best Practices**
- Mobile-first approach
- DRY (Don't Repeat Yourself)
- Semantic class names
- Organized comments
- CSS variables for consistency

✅ **JavaScript Best Practices**
- Vanilla JavaScript (no dependencies)
- Progressive enhancement
- Unobtrusive code
- Event delegation where applicable
- Error handling

✅ **Web Standards**
- Semantic HTML5
- CSS3 standards
- Web Accessibility Guidelines (WCAG 2.1)
- SEO best practices

## Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --color-primary: #2563eb;
    --color-secondary: #10b981;
    /* ... more colors ... */
}
```

### Updating Content
1. Edit the HTML files to change text
2. Update image sources (replace placeholder SVGs)
3. Modify navigation links in all pages
4. Update footer information

### Adding Pages
1. Create new HTML file
2. Copy header/footer from existing page
3. Update navigation in all pages
4. Add link to new page in nav menus

## Performance Metrics

Expected Lighthouse scores:
- **Accessibility**: 100
- **SEO**: 100
- **Performance**: 95+
- **Best Practices**: 100

## License

This project is open source and available under the MIT License.

## Contact

For questions or suggestions about this portfolio website, please use the contact form on the website.

---

**Built with semantic HTML5 and accessibility best practices** ♿✨
