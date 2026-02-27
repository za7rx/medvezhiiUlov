import { startFishing, chooseDifficulty } from './src/game.js'; 
 
async function main() { 
  console.log('?? ===== МЕДВЕЖИЙ УЛОВ ===== ??\n'); 
  const fishCount = await chooseDifficulty(); 
  console.log(`?? Запуск рыбалки с ${fishCount} рыбами\n`); 
  await startFishing(fishCount); 
  console.log('\n?? Спасибо за игру!'); 
} 
 
main().catch(console.error); 
