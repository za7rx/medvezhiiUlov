import { spawnFish } from './fish.js';
import { printResults } from './ui.js';
import readline from 'readline';

export const DIFFICULTY = {
  EASY: { name: 'лёгкий', fish: 3 },
  MEDIUM: { name: 'средний', fish: 5 },
  HARD: { name: 'сложный', fish: 10 },
};

export async function catchFish(count) {
  const fishes = spawnFish(count);
  const results = await Promise.allSettled(fishes);
  
  let caught = 0, escaped = 0;
  results.forEach(result => {
    result.status === 'fulfilled' ? caught++ : escaped++;
  });
  return { caught, escaped };
}

export async function startFishing(count) {
  console.log(`🐻 Медведь начал рыбалку! В реке ${count} рыб...\n`);
  const result = await catchFish(count);
  printResults(result);
}

export function chooseDifficulty() {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    console.log('🎣 Выбери уровень сложности:');
    console.log('1. Лёгкий (3 рыбы)');
    console.log('2. Средний (5 рыб)');
    console.log('3. Сложный (10 рыб)');
    
    rl.question('\nТвой выбор (1-3): ', (answer) => {
      rl.close();
      switch(answer.trim()) {
        case '1': resolve(DIFFICULTY.EASY.fish); break;
        case '2': resolve(DIFFICULTY.MEDIUM.fish); break;
        case '3': resolve(DIFFICULTY.HARD.fish); break;
        default: 
          console.log('⚠️ Ставим средний уровень');
          resolve(DIFFICULTY.MEDIUM.fish);
      }
    });
  });
}