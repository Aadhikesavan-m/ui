FROM node:24-alpine AS build
WORKDIR /app
COPY vipassana-ui/package.json vipassana-ui/package-lock.json ./vipassana-ui/
WORKDIR /app/vipassana-ui
RUN npm install
COPY vipassana-ui/. .
RUN npm run build
FROM nginx:latest
COPY --from=build /app/vipassana-ui/dist /usr/share/nginx/html
COPY vipassana-ui/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 81
CMD ["nginx", "-g", "daemon off;"]