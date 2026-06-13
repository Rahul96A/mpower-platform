# Multi-stage for Angular static (nginx)
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --legacy-peer-deps
COPY . .
RUN npx ng build agent-desktop --configuration=production

FROM nginx:alpine
COPY --from=build /app/dist/apps/agent-desktop/browser /usr/share/nginx/html
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
