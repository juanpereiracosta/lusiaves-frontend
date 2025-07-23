FROM node:22.17.1 AS node-builder

# ARG TRANSMIT_URL='https://{{url}}.abkaizen.com'

WORKDIR /srv/repo/
COPY ./ /srv/repo
RUN npm install
# RUN npm audit fix

ENV BASE_URL=/api
# ENV AZURE_REDIRECT=/api/redirect
# ENV TRANSMIT_URL=$TRANSMIT_URL

RUN npm run generate

FROM nginx:1.29-alpine

EXPOSE 80
COPY ./nginx.default.conf /etc/nginx/conf.d/default.conf
COPY --from=node-builder /srv/repo/.output/public/ /usr/share/nginx/html
