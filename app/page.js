// 메인 페이지 (현재는 실제 기능이 없는 안내용 자리표시자입니다)
//
// 이 프로젝트의 핵심 자동화(알림 캐치, 쿠팡 자동결제)는 Tasker/MacroDroid가
// 안드로이드 기기 안에서 전부 처리합니다. 이 Next.js 앱은 향후 설정 화면 등
// 보조 용도로만 사용될 예정이며, Vercel에 배포될 준비를 위한 뼈대입니다.
export default function HomePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>꿀딜 자동 캐치 & 쿠팡 자동결제</h1>
      <p>
        이 화면은 아직 실제 기능이 없는 자리표시자입니다. 핵심 자동화는
        안드로이드 기기 안의 Tasker/MacroDroid가 처리하며, 이 앱은 향후
        보조 설정 화면 등을 위한 뼈대로 준비되어 있습니다.
      </p>
    </main>
  );
}
