# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine

# Copy the SPA-ready nginx config
COPY default.conf.template /etc/nginx/templates/default.conf.template

# Copy build output
COPY --from=builder /app/dist /usr/share/nginx/html

# Environment variable required by Cloud Run
ENV PORT=8080

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
