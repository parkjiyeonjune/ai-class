# UI Test Components Project

React + MUI를 사용한 16개 UI 요소 테스트 프로젝트입니다.

## 프로젝트 구조

```
ui_test/
├── src/
│   ├── components/
│   │   ├── sections/          # UI 섹션별 컴포넌트
│   │   │   ├── SectionContainer.jsx
│   │   │   └── index.js
│   │   ├── ui/                # 개별 UI 요소 컴포넌트
│   │   │   └── index.js
│   │   └── Layout.jsx         # 메인 레이아웃
│   ├── styles/
│   │   └── theme.js           # MUI 테마 설정
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## 시작하기

1. 의존성 설치
```bash
npm install
```

2. 개발 서버 실행
```bash
npm run dev
```

## 추가할 UI 요소 목록

1. 버튼 컴포넌트
2. 입력 필드
3. 체크박스 & 라디오
4. 드롭다운 메뉴
5. 탭 컴포넌트
6. 모달 & 다이얼로그
7. 테이블
8. 카드 컴포넌트
9. 리스트
10. 네비게이션
11. 프로그레스 바
12. 알림 & 스낵바
13. 툴팁
14. 아코디언
15. 슬라이더
16. 데이트 피커

## 사용 기술

- React 18
- Vite
- Material-UI (MUI) 5
- Emotion (CSS-in-JS)

## 컴포넌트 추가 방법

1. `src/components/ui/` 폴더에 새 UI 컴포넌트 생성
2. `src/components/sections/` 폴더에 해당 섹션 컴포넌트 생성 (필요시)
3. `App.jsx`에 새 섹션 추가
4. `src/components/ui/index.js`에서 컴포넌트 export
