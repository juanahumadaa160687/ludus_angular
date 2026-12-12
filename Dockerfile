#Compilacción
FROM node:latest AS dev-deps

WORKDIR /app

COPY package.json package.json

RUN npm install

#Etapa 2
FROM node:latest AS builder

WORKDIR /app
COPY --from=dev-deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

#Etapa produccción
FROM nginx:latest AS prod
EXPOSE 80
COPY --from=builder /app/dist/ludus-arcanus-angular/browser/ /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]
