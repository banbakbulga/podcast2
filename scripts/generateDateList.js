const fs = require('fs');
const path = require('path');

// public/data 디렉토리에서 모든 JSON 파일 목록 가져오기
const dataDir = path.join(__dirname, '../public/data');
const files = fs.readdirSync(dataDir)
  .filter(file => file.endsWith('.json') && file !== 'dateList.json')
  .map(file => file.replace('.json', ''))
  .sort();

// dateList.json 파일 생성
const dateListPath = path.join(dataDir, 'dateList.json');
fs.writeFileSync(dateListPath, JSON.stringify(files, null, 2));

console.log(`✅ dateList.json 생성 완료: ${files.length}개 파일`);
console.log('생성된 날짜 목록:', files.slice(0, 10), '...');
