FROM node:alpine
ENV PORT 80
EXPOSE 80

RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app
COPY package.json .
RUN npm install
RUN npm run build
COPY . .

CMD ["npm", "start"]
