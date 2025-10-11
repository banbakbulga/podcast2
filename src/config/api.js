// API 엔드포인트 설정
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'http://localhost:5001' // 임시로 로컬 백엔드 사용 (백엔드 배포 후 실제 URL로 변경 필요)
  : 'http://localhost:5001'; // 개발 환경

export default API_BASE_URL;
