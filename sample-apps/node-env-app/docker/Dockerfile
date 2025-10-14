# ... existing code ...
FROM node:18-alpine

WORKDIR /usr/src/app

# Copy manifests from the subdirectory
COPY sample-apps/node-env-app/package*.json ./

# Optional: if you have native deps, install build tools first
# RUN apk add --no-cache python3 make g++

# Robust install: use ci if lockfile exists, else production install
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --production; fi

# Copy app source from the subdirectory
COPY sample-apps/node-env-app/. .

EXPOSE 80
CMD ["node", "server.js"]
# ... existing code ...
