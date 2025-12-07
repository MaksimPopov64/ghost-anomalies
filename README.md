# Yokai Monitoring Dashboard

Real-time spiritual energy monitoring dashboard for tracking and capturing yokai (spirits) across Tokyo districts.

## 🎯 Overview


### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ghost-dashboard
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000/monitoring](http://localhost:3000/monitoring) in your browser.

### Production Build

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

### Docker Deployment

Build and start with Docker Compose:

```bash
npm run docker:up
```

Or rebuild from scratch:

```bash
npm run docker:rebuild
```

The application will be available at [http://localhost:3000/monitoring](http://localhost:3000/monitoring)



### Commands
- `npm run docker:up` - Build and start container
- `npm run docker:rebuild` - Rebuild from scratch