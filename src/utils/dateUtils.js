// 날짜 배열을 동적으로 가져오는 유틸 함수

export async function getAllDateStrings() {
    // public 폴더 내에서 fetch로 파일 목록을 직접 가져올 수 없으므로, 날짜 목록을 미리 json으로 만들어두거나, 백엔드 API가 필요함
    // 여기서는 프론트엔드에서 가능한 방식(정적 import)과, 개발환경에서 node로 파일 목록을 만들어주는 방식을 안내
    // 실제 서비스에서는 날짜 목록 json을 public/data/dateList.json 등으로 만들어두고 fetch하는 것이 가장 안전함

    // 예시: public/data/dateList.json을 fetch해서 배열로 반환
    const res = await fetch('/data/dateList.json');
    if (!res.ok) return [];
    const dateList = await res.json();
    return dateList;
}

// 개발환경에서 dateList.json을 만드는 node 스크립트 예시 (실제 사용 시 scripts/ 아래에 별도 파일로 작성)
// const fs = require('fs');
// const path = require('path');
// const dataDir = path.join(__dirname, '../../public/data');
// const rawDir = path.join(dataDir, 'rawFile');
// const files = [
//   ...fs.readdirSync(dataDir).filter(f => f.endsWith('.json') && !f.includes('dateList')),
//   ...fs.readdirSync(rawDir).filter(f => f.endsWith('.json'))
// ];
// const dates = files.map(f => f.replace('.json', ''));
// fs.writeFileSync(path.join(dataDir, 'dateList.json'), JSON.stringify(dates, null, 2)); 