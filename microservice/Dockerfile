FROM node:18-alpine

WORKDIR /app

# Install only production dependencies by default
COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3000
CMD ["node", "src/app.js"]
