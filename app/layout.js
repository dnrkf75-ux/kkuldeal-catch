// 앱 전체에 공통으로 적용되는 최상위 레이아웃입니다.
// 지금 단계에서는 최소한의 뼈대만 갖추고 있습니다.
export const metadata = {
  title: "꿀딜 자동 캐치",
  description: "꿀딜 알림 자동 캐치 & 쿠팡 자동결제 프로젝트의 보조 화면 자리표시자입니다.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
