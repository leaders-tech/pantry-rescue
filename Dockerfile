FROM node:22-alpine AS build
WORKDIR /app
COPY scripts/build.mjs scripts/build.mjs
COPY index.html styles.css app.js recipes.js food-art.js ./
COPY assets/ assets/
RUN node scripts/build.mjs

FROM caddy:2-alpine
RUN adduser -D pantri
COPY --from=build /app/dist/ /srv/
USER pantri
EXPOSE 8080
CMD ["caddy", "file-server", "--root", "/srv", "--listen", ":8080"]
