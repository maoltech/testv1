# Use official Node image
FROM node:20-alpine

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy app source
COPY . .

# Expose port (change if your app uses another port)
EXPOSE 3000

# Run the application
CMD ["node", "index.js"]