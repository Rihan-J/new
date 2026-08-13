# Use Puppeteer image which includes Chromium and its dependencies
FROM ghcr.io/puppeteer/puppeteer:latest

# Switch to root to install concurrently and set permissions if needed
USER root

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

# Set environment variable for Puppeteer to use the installed Chromium
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome-stable

# Render provides the port in the PORT env var
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "run", "start:prod"]
