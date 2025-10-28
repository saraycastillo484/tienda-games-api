
# Imagen ligera de Node
FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* .npmrc* ./ 2>/dev/null || true
RUN npm install --production

COPY . .

EXPOSE 3000
CMD ["npm","start"]
