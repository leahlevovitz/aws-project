# Serverless Product Catalog: Angular + AWS Lambda

This project is a modern Angular application for browsing and exploring products through a clean and responsive user interface. The app supports category-based navigation and product detail views, while communicating with AWS Lambda endpoints to fetch product data dynamically.

## Overview

The application provides a simple product catalog experience with:

- Category-based product browsing
- Product detail pages
- Client-side routing for a smooth single-page experience
- Integration with AWS Lambda for backend data retrieval
- Deployment support for static hosting on Amazon S3

## Tech Stack

- Angular 21
- TypeScript
- RxJS
- Angular Router
- AWS Lambda
- Amazon S3 deployment via AWS CLI and PowerShell

## Project Structure

- src/app/ — main application components and routing
- src/product-list-component/ — product listing view
- src/product-detail/ — product detail view
- deploy.ps1 — deployment script for publishing the app to S3

## Prerequisites

Before running the project, make sure you have the following installed:

- Node.js (v20 or later)
- npm (v10 or later)
- Angular CLI (v21 or later)
- AWS CLI configured with valid credentials for deployment

## Installation

Install the project dependencies:

```bash
npm install
```

## Running the Application

Start the development server:

```bash
npm start
```

Then open your browser at:

```text
http://localhost:4200/
```

The app will automatically reload when source files are changed.

## Building for Production

Create a production build:

```bash
npm run build
```

The compiled output will be generated in the dist/ directory.

## Testing

Run the unit tests:

```bash
npm test
```

## Deployment

A deployment script is included in deploy.ps1. It builds the Angular app for production and uploads the contents to an Amazon S3 bucket.

Before running it, update the bucket name in the script to match your AWS environment.

```powershell
./deploy.ps1
```


## What I learned
- A serverless setup: the Angular app is static files on S3 and the data comes from Lambda endpoints, so there is no server to run or maintain.
- Scripting the build-and-upload in `deploy.ps1` made deployment one repeatable command instead of manual steps.
