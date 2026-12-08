# pull official base image
FROM node:18-alpine AS build

WORKDIR /app

COPY ./package.json ./package-lock.json ./.npmrc ./

# No --omit=dev / NODE_ENV=production here: next.config.js needs devDependencies
# (crypto-browserify, stream-browserify, buffer, ...) at build time.
RUN npm ci

COPY . .

RUN npm run build

#############################################################################################
###                                 PRODUCTION IMAGE                                      ###
#############################################################################################
FROM nginx:alpine

RUN apk -U upgrade
RUN apk update && apk add --upgrade --no-cache libexpat libxml2 libxslt curl

RUN rm -rf /usr/share/nginx/html/
COPY --from=build /app/out /usr/share/nginx/html
WORKDIR /usr/share/nginx/html

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d

COPY ./env.sh .
COPY ./.env.template .env

RUN chmod g+rwx /var/cache/nginx /var/run /var/log/nginx
RUN chmod g+rwx /usr/share/nginx/html/

RUN apk add --no-cache bash
RUN chmod g+rwx env.sh

CMD ["/bin/bash", "-c", "/usr/share/nginx/html/env.sh && nginx -g \"daemon off;\""]
