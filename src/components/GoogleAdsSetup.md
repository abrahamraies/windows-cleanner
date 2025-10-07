# Google Ads Setup Guide for Crystal Clear Windows

## Campaign Structure

### Campaign 1: Residential Window Cleaning
**Budget Recommendation**: $50-100 AUD per day
**Location**: Major Australian cities (Sydney, Melbourne, Brisbane, Perth, Adelaide)

#### Ad Group 1: Residential Window Cleaning
**Keywords**: 
- window cleaning near me
- residential window cleaning
- house window cleaning
- home window cleaning service
- window cleaner residential

**Sample Ad Copy**:
```
Headline 1: Professional Window Cleaning
Headline 2: Residential Services | Free Quote
Headline 3: Sydney Melbourne Brisbane Perth
Description 1: Get crystal clear windows for your home. Licensed, insured & guaranteed. Book your free quote today!
Description 2: 15+ years experience. Eco-friendly products. Flexible scheduling. Call now for same-day service.
```

#### Ad Group 2: Window Cleaning Services
**Keywords**:
- window cleaning services
- professional window cleaner
- window washing service
- glass cleaning service
- window maintenance

**Sample Ad Copy**:
```
Headline 1: Expert Window Cleaning Services
Headline 2: Australia Wide | Licensed & Insured
Headline 3: Book Online or Call Today
Description 1: Professional window cleaning with 100% satisfaction guarantee. Serving residential & commercial.
Description 2: Free quotes, flexible scheduling, eco-friendly products. 15+ years trusted experience.
```

### Campaign 2: Commercial Window Cleaning
**Budget Recommendation**: $75-150 AUD per day

#### Ad Group 1: Commercial Window Cleaning
**Keywords**:
- commercial window cleaning
- office window cleaning
- business window cleaner
- storefront cleaning
- high rise window cleaning

**Sample Ad Copy**:
```
Headline 1: Commercial Window Cleaning
Headline 2: Office Buildings | Storefronts
Headline 3: Regular Maintenance Available
Description 1: Professional commercial window cleaning for offices and retail. Licensed, insured, competitive rates.
Description 2: Regular maintenance programs. Emergency cleaning. High-rise specialists. Get your quote today!
```

## Conversion Tracking Setup

### 1. Contact Form Submissions
```javascript
// Add to contact form submission success
gtag('event', 'conversion', {
  'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
  'transaction_id': ''
});
```

### 2. Phone Call Conversions
```javascript
// Add to phone number clicks
gtag('event', 'conversion', {
  'send_to': 'AW-CONVERSION_ID/PHONE_CONVERSION_LABEL'
});
```

### 3. Quote Requests
```javascript
// Add to quote request buttons
gtag('event', 'conversion', {
  'send_to': 'AW-CONVERSION_ID/QUOTE_CONVERSION_LABEL',
  'value': 1.0,
  'currency': 'AUD'
});
```

## Landing Page Optimization

### Page 1 (About Us) - Target Keywords:
- "window cleaning Australia"
- "professional window cleaner"
- "residential window cleaning"
- "licensed window cleaning service"

### Page 2 (Services) - Target Keywords:
- "window cleaning services"
- "commercial window cleaning"
- "house window cleaning"
- "window washing service"

## Budget Recommendations

| Campaign Type | Daily Budget | Monthly Budget |
|---------------|-------------|----------------|
| Residential   | $50-100 AUD | $1,500-3,000 AUD |
| Commercial    | $75-150 AUD | $2,250-4,500 AUD |
| **Total**     | **$125-250 AUD** | **$3,750-7,500 AUD** |

## Key Performance Indicators (KPIs)
- Cost Per Click (CPC): $2-8 AUD
- Click Through Rate (CTR): 3-8%
- Conversion Rate: 5-15%
- Cost Per Acquisition (CPA): $30-100 AUD
- Return on Ad Spend (ROAS): 300-500%

## Ad Extensions to Use
1. **Sitelink Extensions**: About Us, Services, Contact, Free Quote
2. **Call Extensions**: +61 400 123 456
3. **Location Extensions**: Service areas
4. **Structured Snippets**: Services offered, certifications
5. **Price Extensions**: Starting prices for different services