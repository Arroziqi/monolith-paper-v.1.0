FROM node:20-alpine
WORKDIR /app

RUN apk add --no-cache postgresql-client

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY prisma/ ./prisma/
RUN npx prisma generate

COPY src/ ./src/

EXPOSE 3000
CMD sh -c '\
  echo "Waiting for PostgreSQL...";\
  until pg_isready -h postgres -p 5432 -U postgres; do sleep 1; done;\
  echo "PostgreSQL ready";\
  echo "Running migrations...";\
  npx prisma db push;\
  echo "Migrations done";\
  exec npx ts-node src/index.ts\
'