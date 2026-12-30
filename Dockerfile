
# Use Node.js base image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json ./

# Copy application and tests
COPY app.js ./
COPY tests ./tests

# Expose application port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
