# Table Generator Deployment Instructions

## 🚀 Deployment Preparation

### Prerequisites

- Node.js 18+ installed
- npm 9+ or yarn 1.22+
- Git repository configured
- Access to hosting (Netlify, Vercel, GitHub Pages, etc.)

### Readiness Check

Before deployment, ensure that:

1. All tests pass successfully
2. Application builds without errors
3. Linter shows no critical errors
4. All dependencies are installed

```bash
# Run tests
npm test

# Linter check
npm run lint

# Build project
npm run build
```

## 📦 Project Build

### Production Build

```bash
# Install dependencies
npm ci --only=production

# Build project
npm run build
```

After successful build, an optimized bundle for production will be created in the `dist/` directory.

### Build Verification

```bash
# Preview built project
npm run preview
```

## 🌐 Deployment on Various Platforms

### Netlify

#### Automatic Deployment

1. Connect GitHub repository to Netlify
2. Configure build parameters:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18` or higher

#### Manual Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod --dir=dist
```

### Vercel

#### Automatic Deployment

1. Connect GitHub repository to Vercel
2. Vercel will automatically detect settings for React + Vite
3. Configure environment variables if necessary

#### Manual Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### GitHub Pages

#### GitHub Actions Setup

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

#### Manual Deployment

```bash
# Build project
npm run build

# Switch to gh-pages branch
git checkout gh-pages

# Copy built files
cp -r dist/* .

# Commit and push changes
git add .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages
```

### Docker

#### Dockerfile

Create `Dockerfile` in project root:

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build project
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
```

#### nginx.conf

Create `nginx.conf` file:

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;
    
    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;
        
        # SPA routing handling
        location / {
            try_files $uri $uri/ /index.html;
        }
        
        # Static file caching
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
        
        # Gzip compression
        gzip on;
        gzip_vary on;
        gzip_min_length 1024;
        gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
    }
}
```

#### Build and Run Docker Image

```bash
# Build image
docker build -t table-generator .

# Run container
docker run -p 80:80 table-generator
```

### AWS S3 + CloudFront

#### S3 Setup

1. Create S3 bucket
2. Configure static hosting
3. Update bucket policy for public access

#### CloudFront Setup

1. Create CloudFront distribution
2. Specify S3 bucket as origin
3. Configure caching and compression

#### Deployment

```bash
# Install AWS CLI
pip install awscli

# Configure credentials
aws configure

# Sync with S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## 🔧 Environment Configuration

### Environment Variables

Create `.env.production` file:

```env
# API endpoints
VITE_API_URL=https://api.example.com

# Feature flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_DEBUG=false

# Build configuration
VITE_APP_VERSION=$npm_package_version
VITE_BUILD_DATE=$BUILD_DATE
```

### Vite Configuration

Update `vite.config.ts` for production:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          redux: ['@reduxjs/toolkit', 'react-redux'],
        },
      },
    },
  },
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
});
```

## 📊 Monitoring and Analytics

### Google Analytics

Add to `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Sentry for Error Monitoring

```bash
# Install Sentry
npm install @sentry/react @sentry/tracing
```

Setup in `main.tsx`:

```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

## 🔒 Security

### HTTPS

Ensure all production environments use HTTPS:

- Configure SSL certificates
- Force redirect HTTP to HTTPS
- Use HSTS headers

### CSP (Content Security Policy)

Add to `index.html`:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline';">
```

### Security Headers

Configure headers on server:

```nginx
# nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

## 🚨 Troubleshooting

### Common Issues

#### Build Errors

```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf dist .vite
```

#### Routing Issues

Ensure SPA fallback is configured:

```nginx
# nginx
try_files $uri $uri/ /index.html;
```

#### CORS Issues

Configure CORS headers on server or use proxy in development.

### Logs and Debugging

```bash
# View logs
npm run build --verbose

# Bundle analysis
npm run build --analyze
```

## 📈 Performance Optimization

### Bundle Analysis

```bash
# Install analyzer
npm install --save-dev rollup-plugin-visualizer

# Analyze bundle size
npm run build:analyze
```

### Lazy Loading

```typescript
// Example of lazy loading components
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
```

### Code Splitting

Configure dynamic imports for code splitting:

```typescript
// Dynamic utility imports
const utils = await import('./utils');
```

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/ci-cd.yml`:

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: '18'
    - run: npm ci
    - run: npm test
    - run: npm run lint

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: '18'
    - run: npm ci
    - run: npm run build
    - uses: actions/upload-artifact@v3
      with:
        name: dist
        path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
    - uses: actions/download-artifact@v3
      with:
        name: dist
    - name: Deploy to production
      run: |
        # Deployment commands
        echo "Deploying to production..."
```

## 📚 Additional Resources

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Deployment](https://create-react-app.dev/docs/deployment/)
- [Netlify Documentation](https://docs.netlify.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
