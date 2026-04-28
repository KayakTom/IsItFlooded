FROM node:lts-alpine
ENV NODE_ENV=production
WORKDIR /app/src
COPY ["package.json", "package-lock.json*", "npm-shrinkwrap.json*", "./"]
RUN npm install --production --silent && mv node_modules ../
COPY . .
EXPOSE 5500
RUN chown -R node /app/src
USER node
CMD ["node", "src/index.js"]
