# Use Node 20 (required for Next.js >= 14)
FROM node:20-alpine AS base

# Set working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the entire project
COPY . .

# Build Next.js app
RUN npm run build

# Expose Next.js port
EXPOSE 3000

# Start the Next.js app
CMD ["npm", "start"]
