FROM node:21-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=7070

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 7070

CMD ["node", "server.js"]