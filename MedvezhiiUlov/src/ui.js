export function printResults({ caught, escaped }) {
  const total = caught + escaped;
  const percent = total > 0 ? Math.round((caught / total) * 100) : 0;
  console.log('='.repeat(40));
  console.log(`🐻 ИТОГ: поймано ${caught}, уплыло ${escaped}`);
  console.log(`📊 Успешность: ${percent}%`);
  console.log('='.repeat(40));
}