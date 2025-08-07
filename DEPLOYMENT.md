# Vercel Deployment Configuration

This file contains deployment instructions for Vercel and other platforms.

## Vercel Deployment

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/civic-rights-bot)

### Manual Deployment

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/civic-rights-bot.git
   git push -u origin main
   ```

2. **Connect to Vercel**

   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables

3. **Environment Variables in Vercel**
   ```
   GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
   NEXT_PUBLIC_APP_NAME=Civic Rights FAQ Bot
   NEXT_PUBLIC_SDG_FOCUS=SDG 16 - Peace, Justice and Strong Institutions
   ```

## Other Deployment Options

### Netlify

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Add environment variables in site settings

### Railway

1. Connect GitHub repository
2. Railway will auto-detect Next.js
3. Add environment variables
4. Deploy automatically

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001
COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
USER nextjs
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Setup

For production deployment, ensure you have:

1. **Google Gemini API Key**

   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Add to environment variables

2. **Domain Configuration**

   - Update CORS settings if needed
   - Configure custom domain
   - Set up SSL certificate

3. **Analytics Setup**
   - Configure Google Analytics (optional)
   - Set up error tracking
   - Monitor performance

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Verify chat functionality with API key
- [ ] Test language switching
- [ ] Check mobile responsiveness
- [ ] Verify dark/light mode toggle
- [ ] Test admin panel functionality
- [ ] Confirm analytics tracking
- [ ] Check error handling
- [ ] Validate accessibility features
- [ ] Test performance on different devices

## Monitoring and Maintenance

1. **Regular Updates**

   - Update dependencies monthly
   - Monitor security advisories
   - Update knowledge base content

2. **Performance Monitoring**

   - Check Core Web Vitals
   - Monitor API response times
   - Track user engagement

3. **Content Updates**
   - Review legal information quarterly
   - Update contact information
   - Add new FAQ items based on user questions

## Support and Troubleshooting

### Common Issues

1. **API Key Not Working**

   - Verify key is correctly set in environment variables
   - Check Google AI Studio for key status
   - Ensure billing is enabled for Gemini API

2. **Build Failures**

   - Check Node.js version compatibility
   - Verify all dependencies are installed
   - Review build logs for specific errors

3. **Runtime Errors**
   - Check browser console for errors
   - Verify environment variables are set
   - Test in different browsers

### Getting Help

- Check GitHub Issues
- Review documentation
- Contact support team
- Join community discussions
