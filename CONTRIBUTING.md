# Contributing to Swiss Tech Ecosystem Map

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## 🎯 Ways to Contribute

- **Add Companies**: Submit information about tech companies in Switzerland
- **Update Information**: Keep existing company data current
- **Improve UI/UX**: Enhance the user interface and experience
- **Fix Bugs**: Report and fix issues
- **Documentation**: Improve guides and documentation

## 📋 Adding a Company - Detailed Guide

### Step 1: Prepare Your Submission

Before submitting, gather:
- ✅ Official company name
- ✅ Company website
- ✅ SVG logo (see logo guidelines below)
- ✅ Exact location coordinates
- ✅ Company category (corporate/academia/startup)
- ⭕ Office address (optional but recommended)
- ⭕ Employee count (optional)
- ⭕ Brief description (optional)

### Step 2: Logo Requirements

**Format & Technical Specs:**
- Must be SVG format
- File size under 50KB (optimized)
- Viewbox properly set
- No embedded raster images
- Clean paths without unnecessary elements

**Legal Considerations:**
- Ensure you have permission to use the logo
- Company logos are typically trademarked
- This is an informational/educational project showcasing the Swiss tech ecosystem

**Where to Find Logos:**
- Company's official press/media kit
- Company's official website (footer or about section)
- With company's permission

### Step 3: Find Exact Coordinates

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for the company's office
3. Right-click on the exact building/location
4. Click on the coordinates (they'll be copied)
5. Format as: `lat: XX.XXXX, lng: X.XXXX`

**Example:**
```
Google Zürich: lat: 47.3769, lng: 8.5417
```

### Step 4: Add to `companies.ts`

Open `src/data/companies.ts` and add your entry:

```typescript
{
  id: 'company-slug',           // lowercase, hyphens, unique
  name: 'Company Name',          // official name
  logo: '/logos/company.svg',    // path to your logo
  location: {
    lat: 47.3769,
    lng: 8.5417
  },
  address: 'Full Address',       // optional
  employees: 1000,               // optional, number
  website: 'https://...',        // must start with https://
  category: 'corporate',         // or 'academia' or 'startup'
  description: 'One sentence',   // optional, keep brief
}
```

### Step 5: Place Logo File

1. Save your SVG in `/public/logos/`
2. Use lowercase, hyphens: `company-name.svg`
3. Test it renders correctly

### Step 6: Test Locally

```bash
npm run dev
```

- Verify company appears on map
- Check popup displays correctly
- Ensure logo loads properly
- Test website link works

### Step 7: Submit Pull Request

**PR Title Format:**
```
Add [Company Name] to map
```

**PR Description Template:**
```markdown
## Company Information

- **Name**: Company Name
- **Category**: Corporate/Academia/Startup
- **Location**: City, Switzerland
- **Website**: https://...
- **Employees**: ~X,XXX (if known)

## Checklist

- [ ] Logo added to `/public/logos/`
- [ ] Company data added to `src/data/companies.ts`
- [ ] Tested locally
- [ ] Coordinates verified
- [ ] Logo is optimized SVG
- [ ] All required fields included

## Why this company?

Brief explanation of why this company is relevant to Swiss tech ecosystem.
```

## 🏷️ Category Guidelines

### Corporate
- Established companies (typically 5+ years)
- Significant Swiss presence (office with staff)
- Tech-focused or major tech division

### Academia
- Universities and technical institutes
- Research centers and labs
- Educational institutions with tech programs

### Startup
- Newer companies (typically under 5 years)
- Scale-ups and growing companies
- Innovation-focused businesses

## 🐛 Reporting Bugs

Use GitHub Issues with:
- Clear title
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser and OS information

## 💡 Suggesting Features

Open an issue with:
- Clear feature description
- Use case / why it's valuable
- Potential implementation ideas

## 📝 Code Style

- TypeScript for type safety
- Functional React components
- Tailwind CSS for styling
- ESLint rules (run `npm run lint`)
- Meaningful variable names
- Comments for complex logic

## 🔍 Review Process

1. Automated checks run on PR
2. Maintainer reviews submission
3. Feedback or approval given
4. Merge and deploy

**Review typically takes 2-5 days.**

## ✅ Quality Standards

- Accurate information
- Working links
- Proper formatting
- No duplicates
- Relevant to Swiss tech ecosystem

## 🚫 What NOT to Submit

- Companies without Swiss presence
- Duplicate entries
- Non-tech companies
- Spam or promotional content
- Inaccurate information

## 📮 Questions?

- Open a [GitHub Issue](https://github.com/yourusername/swiss-tech-map/issues)
- Tag with `question` label

## 🙏 Thank You!

Every contribution helps showcase Switzerland's amazing tech ecosystem!

---

**Happy Contributing! 🇨🇭**
