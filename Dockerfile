FROM node:alpine
ENV PORT 80
EXPOSE 80
ENV API_URL 'https://localhost:9000/'

RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app
COPY package.json .
COPY . .
RUN npm install
RUN npm run build

CMD ["npm", "start"]
