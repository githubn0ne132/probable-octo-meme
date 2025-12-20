#!/bin/bash
set -e

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}Starting Zero-Ops Onboarding...${NC}"

# 1. Environment Guard
NODE_VERSION=$(node -v | cut -d'v' -f2)
REQUIRED_VERSION="22"

if [[ "${NODE_VERSION%%.*}" -lt "$REQUIRED_VERSION" ]]; then
  echo -e "${RED}Error: Node.js 22+ is required. You have ${NODE_VERSION}.${NC}"
  echo "Please download the latest version from: https://nodejs.org/"
  exit 1
fi

echo -e "${GREEN}✓ Node.js version check passed (${NODE_VERSION})${NC}"

# 2. State Management
# Create /data directory
if [ ! -d "data" ]; then
  mkdir data
  echo -e "${GREEN}✓ Created /data directory${NC}"
fi

# Auto-generate .env
if [ ! -f ".env" ]; then
  echo "DATABASE_URL=file:./data/finance.db" > .env
  echo -e "${GREEN}✓ Generated .env file${NC}"
fi

# 3. Auto-Launch & Database Sync
echo "Installing dependencies..."
# Detect package manager (prefer pnpm > npm)
if command -v pnpm &> /dev/null; then
    PKG_MANAGER="pnpm"
    pnpm install
else
    PKG_MANAGER="npm"
    npm install
fi

echo -e "${GREEN}✓ Dependencies installed${NC}"

echo "Rebuilding better-sqlite3..."
npm rebuild better-sqlite3
echo -e "${GREEN}✓ better-sqlite3 rebuilt${NC}"

echo "Syncing database..."
if [ "$PKG_MANAGER" = "pnpm" ]; then
    npx drizzle-kit push
else
    npx drizzle-kit push
fi
echo -e "${GREEN}✓ Database synced${NC}"

echo -e "${GREEN}All set! Starting development server...${NC}"

if [ "$PKG_MANAGER" = "pnpm" ]; then
    pnpm dev
else
    npm run dev
fi
