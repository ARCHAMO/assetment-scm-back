# Application Docker file Configuration
# Visit https://docs.docker.com/engine/reference/builder/
# Using multi stage build

# Prepare the image when build
# also use to minimize the docker image
FROM node:14-alpine as builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build


# Build the image as production
# So we can minimize the size
FROM node:14-alpine

WORKDIR /app
COPY package*.json ./
ENV PORT=4000
ENV NODE_ENV=Production
RUN npm install
COPY --from=builder /app/dist ./dist
EXPOSE ${PORT}

CMD ["npm", "run", "start"]


# FROM node:18-alpine as development

# WORKDIR /app

# COPY tsconfig*.json ./
# COPY package*.json ./

# RUN npm ci

# COPY src/ src/

# RUN npm run build

# FROM node:18-alpine as production

# WORKDIR /app

# COPY package*.json ./

# RUN npm ci --omit=dev

# COPY --from=development /app/dist/ ./dist/

# EXPOSE 3000

# CMD [ "node", "dist/main.js" ]


