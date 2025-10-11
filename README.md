# 🎙️ FM Radio Script Curation Platform

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=GitHub%20Pages&logoColor=white)](https://banbakbulga.github.io/podcast2/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)

> **AI 기반 라디오 방송 디지털 아카이브 플랫폼**  
> Whisper와 GPT를 활용해 라디오 방송을 자동으로 조각화하고, React 기반 인터페이스로 탐색 가능한 디지털 아카이브를 구현합니다.

## 🌟 주요 특징

- 🎧 **AI 음성 인식**: OpenAI Whisper를 활용한 고품질 음성-텍스트 변환
- 🤖 **지능형 조각화**: GPT-4o-mini가 방송 내용을 의미 단위로 자동 분할 및 태깅
- 🎵 **음악 메타데이터**: Spotify API 연동으로 음악 정보 자동 수집
- 🎬 **영화 정보**: OMDb API를 통한 영화 메타데이터 제공
- 🔍 **고급 검색**: 날짜, 키워드, 카테고리별 다중 필터링
- 📱 **반응형 디자인**: 모든 디바이스에서 최적화된 사용자 경험
- ⚡ **실시간 재생**: 웹 기반 오디오 플레이어로 구간별 재생

## 📖 프로젝트 소개

### 문제점
기존 라디오 방송 아카이브는 다음과 같은 한계가 있습니다:
- 🔍 **검색 불가능**: 원하는 내용을 찾기 어려움
- ⏰ **시간 소모**: 원하는 구간을 찾기 위해 전체 방송을 들어야 함
- 📝 **메타데이터 부족**: 음악, 영화 정보가 체계적으로 정리되지 않음

### 해결책
**1992년 FM 영화음악** 방송 데이터를 대상으로 AI 기반 자동화 프로세스를 구축:

1. 🎧 **음성 인식**: Whisper로 음성을 텍스트로 전사
2. 🤖 **지능형 분석**: GPT-4o-mini가 방송 내용을 의미 단위로 자동 분할
3. 🏷️ **자동 태깅**: 영화, 음악, 광고, 사연 등 카테고리별 자동 분류
4. 📊 **메타데이터 수집**: Spotify, OMDb API로 관련 정보 자동 수집
5. 🖥️ **인터랙티브 UI**: React 기반 검색/필터/재생 인터페이스 제공

## 🚀 기술 스택

### 🤖 AI/ML
| 기술 | 버전 | 용도 |
|------|------|------|
| **OpenAI Whisper** | 20231117+ | 음성 → 텍스트 변환 |
| **OpenAI GPT-4o-mini** | 1.0.0+ | 텍스트 분석 및 조각화 |
| **OpenAI Python SDK** | 1.0.0+ | GPT API 호출 |

### 🎨 프론트엔드
| 기술 | 버전 | 용도 |
|------|------|------|
| **React** | 18.2.0 | 메인 UI 프레임워크 |
| **React Router DOM** | 7.4.0 | SPA 라우팅 |
| **TailwindCSS** | 3.4.17 | CSS 프레임워크 |
| **Framer Motion** | 12.23.9 | 애니메이션 |
| **React Icons** | 5.5.0 | 아이콘 컴포넌트 |
| **React DatePicker** | 8.4.0 | 날짜 선택 |
| **React Beautiful DnD** | 13.1.1 | 드래그 앤 드롭 |

### ⚙️ 백엔드
| 기술 | 버전 | 용도 |
|------|------|------|
| **Python Flask** | 2.0.0+ | 메인 백엔드 프레임워크 |
| **Flask-CORS** | 4.0.0+ | CORS 처리 |
| **Node.js/Express** | 5.1.0 | 추가 서버 기능 |
| **MongoDB** | - | NoSQL 데이터베이스 |
| **Mongoose** | 8.17.1 | MongoDB ODM |
| **PyMongo** | - | MongoDB Python 드라이버 |

### 🔌 외부 API
| API | 용도 |
|------|------|
| **Spotify API** | 음악 메타데이터 검색 |
| **OMDb API** | 영화 정보 검색 |

### 🛠️ 도구 & 유틸리티
| 기술 | 버전 | 용도 |
|------|------|------|
| **Axios** | 1.11.0 | HTTP 클라이언트 |
| **Date-fns** | 4.1.0 | 날짜 처리 |
| **JWT** | 9.0.2 | 인증 토큰 |
| **Bcrypt** | 5.1.1 | 비밀번호 암호화 |
| **Dotenv** | 16.6.1 | 환경변수 관리 |

### 🚀 배포 & CI/CD
| 기술 | 용도 |
|------|------|
| **GitHub Actions** | CI/CD 자동화 |
| **GitHub Pages** | 정적 사이트 호스팅 |
| **gh-pages** | 6.3.0 | GitHub Pages 배포 |

## 🏗️ 시스템 아키텍처

```mermaid
graph TB
    A[🎧 음성 파일] --> B[Whisper API]
    B --> C[📝 전사 텍스트]
    C --> D[GPT-4o-mini API]
    D --> E[🗂️ 조각화된 데이터]
    E --> F[📊 JSON 파일]
    F --> G[🖥️ React 프론트엔드]
    
    H[🎵 Spotify API] --> I[음악 메타데이터]
    J[🎬 OMDb API] --> K[영화 메타데이터]
    
    I --> G
    K --> G
    
    G --> L[🔍 사용자 검색]
    G --> M[▶️ 오디오 재생]
    G --> N[📱 반응형 UI]
```

## 📂 프로젝트 구조

```
podcast/
├── 📁 public/
│   ├── 🎵 audio/                 # MP3 음원 파일들
│   ├── 📊 data/                  # Whisper 결과 및 GPT 조각화 결과
│   │   ├── 19921104.json         # 조각화된 방송 데이터
│   │   ├── 19921107.json
│   │   ├── ...
│   │   └── dateList.json         # 날짜 목록
│   ├── 🖼️ logo192.png           # 앱 아이콘
│   └── 📄 index.html             # HTML 템플릿
├── 📁 src/
│   ├── 📁 backend/               # Python Flask 백엔드
│   │   ├── app.py               # 메인 Flask 앱
│   │   ├── whisper_gpt.py       # Whisper + GPT 처리
│   │   ├── search_spotify.py    # Spotify API 연동
│   │   └── get_spotify_token.py # 인증 관리
│   ├── 📁 components/            # React 컴포넌트
│   │   ├── Navbar.jsx           # 네비게이션 바
│   │   ├── PlayerControls.jsx   # 재생 컨트롤
│   │   ├── ClipCard.jsx         # 클립 카드
│   │   └── ...
│   ├── 📁 pages/                 # 페이지 컴포넌트
│   │   ├── MainPage.jsx         # 메인 페이지
│   │   ├── ReplayPage.jsx       # 다시듣기 페이지
│   │   ├── CategoryPage.jsx     # 카테고리 페이지
│   │   └── ...
│   ├── 📁 context/               # React Context
│   │   ├── AuthContext.jsx      # 인증 상태 관리
│   │   ├── PlaylistContext.jsx  # 플레이리스트 관리
│   │   └── FavoritesContext.jsx # 즐겨찾기 관리
│   ├── 📁 utils/                 # 유틸리티 함수
│   │   ├── dateUtils.js         # 날짜 처리
│   │   └── playlistApi.js       # 플레이리스트 API
│   └── 📁 config/                # 설정 파일
│       └── api.js               # API 엔드포인트 설정
├── 📁 .github/workflows/         # GitHub Actions
│   └── deploy.yml               # 자동 배포 워크플로우
├── 📄 package.json              # Node.js 의존성
├── 📄 requirements.txt          # Python 의존성
└── 📄 README.md                 # 프로젝트 문서
```

## 🎯 주요 기능

### 🔍 고급 검색 시스템
- **키워드 검색**: 제목, 요약, 태그 기반 검색
- **날짜 필터**: 연도, 월, 특정 날짜별 필터링
- **카테고리 분류**: 영화, 음악, 광고, 사연별 분류
- **실시간 필터링**: 입력과 동시에 결과 업데이트

### 🎵 스마트 플레이어
- **구간별 재생**: 클립 단위로 정확한 구간 재생
- **플레이리스트**: 여러 클립을 순차적으로 재생
- **반복 모드**: 전체 반복, 한 곡 반복 옵션
- **진행률 표시**: 실시간 재생 진행률 시각화

### 🎬 메타데이터 연동
- **Spotify 연동**: 음악 정보 자동 수집 및 링크 제공
- **영화 정보**: OMDb API를 통한 영화 상세 정보
- **앨범 아트**: 음악 앨범 커버 자동 표시

### 👤 사용자 기능
- **Spotify 로그인**: OAuth 2.0 기반 인증
- **즐겨찾기**: 관심 있는 클립 저장 및 관리
- **개인 플레이리스트**: 커스텀 플레이리스트 생성
- **재생 기록**: 최근 재생한 클립 추적

## 🚀 빠른 시작

### 1. 저장소 클론
```bash
git clone https://github.com/banbakbulga/podcast2.git
cd podcast2
```

### 2. 프론트엔드 설정
```bash
# Node.js 의존성 설치
npm install

# 개발 서버 실행
npm start
```

### 3. 백엔드 설정 (선택사항)
```bash
# Python 가상환경 생성
python -m venv venv

# 가상환경 활성화
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# Python 의존성 설치
pip install -r requirements.txt

# 환경변수 설정
cp .env.example .env
# .env 파일에 OPENAI_API_KEY 추가

# 백엔드 서버 실행
python src/backend/app.py
```

### 4. 환경변수 설정
```bash
# .env 파일 생성
OPENAI_API_KEY=your_openai_api_key_here
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
OMDB_API_KEY=your_omdb_api_key
```

## 🌐 배포된 사이트

**🔗 라이브 데모**: [https://banbakbulga.github.io/podcast2/](https://banbakbulga.github.io/podcast2/)

### 주요 페이지
- **메인 페이지**: 전체 방송 목록 및 검색
- **카테고리별**: 영화, 음악, 광고, 사연별 분류된 콘텐츠
- **다시듣기**: 날짜별 방송 다시듣기
- **마이페이지**: 개인 설정 및 즐겨찾기 관리

## 📊 데이터 구조

### 클립 데이터 스키마
```json
{
  "title": "영화 'Back to the Future' 음악 소개",
  "start": 550.0,
  "end": 570.0,
  "summary": "영화 'Back to the Future'의 삽입곡 소개",
  "tags": ["영화", "OST"],
  "music": [
    {
      "title": "The Power of Love",
      "artist": "Huey Lewis and the News",
      "description": "영화의 주요 장면에서 사용되는 삽입곡"
    }
  ],
  "story": "없음",
  "ad": "없음"
}
```

## 🤝 기여하기

1. **Fork** 이 저장소
2. **Feature 브랜치** 생성 (`git checkout -b feature/AmazingFeature`)
3. **변경사항 커밋** (`git commit -m 'Add some AmazingFeature'`)
4. **브랜치에 푸시** (`git push origin feature/AmazingFeature`)
5. **Pull Request** 생성

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 🙏 감사의 말

- **OpenAI**: Whisper 및 GPT API 제공
- **Spotify**: 음악 메타데이터 API 제공
- **OMDb**: 영화 정보 API 제공
- **React 커뮤니티**: 훌륭한 생태계 제공

## 📞 연락처

프로젝트에 대한 문의사항이나 제안사항이 있으시면 언제든지 연락해 주세요!

---

**⭐ 이 프로젝트가 도움이 되었다면 스타를 눌러주세요!**