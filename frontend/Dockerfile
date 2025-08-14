FROM node:22-alpine
WORKDIR /usr/src/react
# COPY package*.json ./
COPY package.json ./
RUN apk add --no-cache --upgrade bash
RUN npm i
# RUN npm install --save-dev @babel/plugin-proposal-private-property-in-object
COPY . .
# RUN chmod +x wait-for-it.sh
EXPOSE 3000
# CMD ["npm", "start"]