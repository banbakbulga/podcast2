// API 엔드포인트 설정
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-backend-domain.com' // 프로덕션 백엔드 URL (실제 배포된 백엔드 URL로 변경 필요)
  : 'http://localhost:5001'; // 개발 환경

export default API_BASE_URL;
