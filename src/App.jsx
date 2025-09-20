import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import theme from './styles/theme';
import Layout from './components/Layout';
import { SectionContainer } from './components/sections';
import { Navigation } from './components/ui';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout>
        <SectionContainer
          title="Navigation 컴포넌트"
          description="Flexbox를 사용한 모던 네비게이션 바입니다."
          sectionNumber={1}
        >
          <Navigation />
        </SectionContainer>

        <SectionContainer
          title="남은 UI 요소들"
          description="앞으로 추가할 UI 요소들입니다."
          sectionNumber={2}
        >
          <p>다음 UI 요소들을 차례대로 추가해주세요:</p>
          <ol>
            <li>버튼 컴포넌트</li>
            <li>입력 필드</li>
            <li>체크박스 & 라디오</li>
            <li>드롭다운 메뉴</li>
            <li>탭 컴포넌트</li>
            <li>모달 & 다이얼로그</li>
            <li>테이블</li>
            <li>카드 컴포넌트</li>
            <li>리스트</li>
            <li>프로그레스 바</li>
            <li>알림 & 스낵바</li>
            <li>툴팁</li>
            <li>아코디언</li>
            <li>슬라이더</li>
            <li>데이트 피커</li>
          </ol>
        </SectionContainer>
      </Layout>
    </ThemeProvider>
  );
}

export default App;
