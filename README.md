# 🎙️ FM Radio Script Curation Platform

> Whisper로 변환된 라디오 방송 스크립트를 GPT를 활용해 **자동 조각화·분류·요약**하고,  
> React 기반 인터페이스로 탐색 가능한 **디지털 아카이브 플랫폼**을 구현합니다.  

---

## 📖 프로젝트 소개

라디오 방송 아카이브는 검색이 불가능하고 원하는 구간을 바로 찾기 어려운 한계가 있습니다.  
본 프로젝트는 **1992년 FM 영화음악** 방송 데이터를 대상으로 다음 과정을 자동화합니다:

1. 🎧 **Whisper** → 음성을 텍스트(JSON)로 전사
2. 🤖 **GPT-4o-mini** → 전사 결과를 20개 내외의 의미 단위(조각)로 자동 분할 및 태깅
3. 🗂️ **JSON 스키마 표준화** → 카테고리(영화, 음악, 광고, 사연) 및 시간·태그 정보 저장
4. 🖥️ **React 프론트엔드** → 검색/필터/재생 가능한 UI 제공
5. ⚡ **FastAPI 백엔드** → 조각화 데이터 및 외부 API(Spotify, OMDb) 연계

---

## 🚀 기술 스택

> **최신 업데이트**: GitHub Pages 자동 배포 설정 완료 ✅

| 영역         | 기술 스택 |
|--------------|-------------------------------------------|
| 음성 인식     | [OpenAI Whisper](https://github.com/openai/whisper) |
| LLM 처리     | OpenAI `gpt-4o-mini` API                  |
| 프론트엔드   | React, TailwindCSS, shadcn/ui             |
| 백엔드 API   | FastAPI (Python)                          |
| 데이터 저장   | JSON 기반 정적 파일 (`public/data/`)        |
| 외부 연계     | Spotify API (음악 메타데이터), OMDb API (영화 정보) |

---

## 📂 디렉토리 구조

```bash
public/
  ├── audio/                  # mp3 음원 파일
  ├── data/                   # Whisper 결과 및 GPT 조각화 결과
  │    ├── 1992XXXX_cleaned.json     # Whisper 출력
  │    ├── 1992XXXX.json             # GPT 조각화 결과
src/
  ├── backend/                # FastAPI 백엔드 코드
  ├── components/             # React UI 컴포넌트
  ├── pages/                  # 페이지 단위 (메인/다시보기/카테고리/로그인 등)