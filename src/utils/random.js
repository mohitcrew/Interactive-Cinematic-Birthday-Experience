export const sample = (items) => items[Math.floor(Math.random() * items.length)];

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const shuffle = (items) =>
  [...items]
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
