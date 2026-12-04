/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Korean-first font stack
        sans: ['"Pretendard Variable"', 'Pretendard', '"Noto Sans KR"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        ink:   '#101214', // 본문·어두운 면
        paper: '#F6F5F1', // 기본 배경
        line:  '#D8D5CC', // 얇은 구분선 (밝은 면)
        mute:  '#565B62', // 보조 텍스트 (밝은 면)
        brand: '#F59E0B', // 기존 브랜드 앰버
        deep:  '#8A4A06', // 밝은 면 위 강조 텍스트
      },
    },
  },
  plugins: [],
}
