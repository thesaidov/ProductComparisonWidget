# Product Comparison Widget

Frontend test assignment.

## Tech

- React
- TypeScript
- Vite

## Features

- Compare up to 3 products
- Remove products
- Highlight different characteristics
- Persistent state after refresh

## Decisions

State is stored in localStorage
because the assignment requires persistence
without backend.

Components are separated by responsibility:

ProductList:
Displays products

ProductCard:
Single product UI

CompareTable:
Comparison logic and visualization

## Run

npm install

npm run dev
