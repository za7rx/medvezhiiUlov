export function getRandomDelay() {
  return Math.floor(Math.random() * 4000) + 1000;
}

export function shouldCatch() {
  return Math.random() < 0.7;
}

export function spawnFish(count) {
  const fishes = [];
  for (let i = 0; i < count; i++) {
    const fishPromise = new Promise((resolve, reject) => {
      const delay = getRandomDelay();
      setTimeout(() => {
        if (shouldCatch()) {
          resolve(`Поймал рыбу #${i + 1}!`);
        } else {
          reject(`Упс, рыба #${i + 1} уплыла...`);
        }
      }, delay);
    });
    fishes.push(fishPromise);
  }
  return fishes;
}