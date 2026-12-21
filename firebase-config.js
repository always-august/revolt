// Firebase 프로젝트 설정 (참가자 모드 서버).
// Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → "SDK 설정 및 구성"의 firebaseConfig 값을 아래에 붙여 넣으면
// 참가자 모드가 Firestore로 동작해요. null 이면 공개 중계 서버 방식으로 동작해요.
// (이 값들은 비밀이 아니에요. 접근 제한은 Firestore 보안 규칙(firestore.rules)으로 해요.)
window.REVOLT_FIREBASE = null;
/* 예:
window.REVOLT_FIREBASE = {
  apiKey: "...",
  authDomain: "프로젝트ID.firebaseapp.com",
  projectId: "프로젝트ID",
  appId: "...",
};
*/
