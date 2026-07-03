# Auth service: a plain Node + Express app that talks to Supabase.
# No g++ (it doesn't compile anything) and no Prisma (it uses the
# Supabase JS client directly), so this is the simplest of the three.
FROM node:22-slim

WORKDIR /app

# Install dependencies first (layer caching).
COPY package*.json ./
RUN npm install

# Copy the rest of the source.
COPY . .

# The app listens on port 8000 (from index.js).
EXPOSE 8000

# Start the server.
CMD ["node", "index.js"]
