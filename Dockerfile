FROM node:20.12.2-bullseye AS dev
WORKDIR /workspace
COPY package.json package-lock.json ./
RUN npm install
COPY . .
EXPOSE 3000 5432
CMD ["npm", "run", "dev"]