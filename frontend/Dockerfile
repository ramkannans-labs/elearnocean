# STAGE 1: Build
FROM node:20-alpine AS build
WORKDIR /app
# Remove any stale (e.g. Windows) node_modules that may have slipped through
RUN rm -rf node_modules
COPY package*.json ./
RUN npm install
COPY . .
# Ensure Linux binaries are used
RUN rm -rf node_modules && npm install && npm run build

# STAGE 2: Serve
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]