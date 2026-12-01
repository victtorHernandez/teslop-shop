
# Dependencias de desarrollo
FROM node:22-bookworm-slim AS development-dependencies-env

WORKDIR /app

RUN apt-get update && apt-get install -y python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm_config_build_from_source=true npm ci


# Dependencias de producción
FROM node:22-bookworm-slim AS production-dependencies-env

WORKDIR /app

RUN apt-get update && apt-get install -y python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm_config_build_from_source=true npm ci --omit=dev


# Construcción del proyecto
FROM node:22-bookworm-slim AS build-env

WORKDIR /app

COPY package*.json ./
COPY --from=development-dependencies-env /app/node_modules ./node_modules
COPY . .

RUN npm run build


# Imagen final de producción
FROM node:22-bookworm-slim AS production

WORKDIR /app

COPY package*.json ./
COPY --from=production-dependencies-env /app/node_modules ./node_modules
COPY --from=build-env /app/dist ./dist

CMD ["npm", "run", "start"]
