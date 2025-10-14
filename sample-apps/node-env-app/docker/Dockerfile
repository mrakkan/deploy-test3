# Dockerfile in non-root path to test dockerfile_path field
FROM node:18-alpine
WORKDIR /usr/src/app

# Copy package manifests and install (no dev deps)
COPY package*.json ./
RUN npm install --omit=dev

# Copy source (includes build.txt created by custom build command run before docker build)
COPY . .

# App listens on PORT (defaults to 80); platform maps host_port:80
EXPOSE 80

# Default CMD (can be overridden by custom run_command in platform)
CMD ["node", "server.js"]