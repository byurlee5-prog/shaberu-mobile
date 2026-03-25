# Shaberu 로그인/회원 상태 레이어

이번 묶음은 `voice-room`을 건드리지 않고, 앱 전체에서 공통으로 쓰는 로그인 상태를 먼저 정리하는 단계입니다.

## 포함 파일
- `src/auth/types.ts`
- `src/auth/constants.ts`
- `src/auth/storage.ts`
- `src/auth/mockGoogleLogin.ts`
- `src/auth/AuthProvider.tsx`
- `src/auth/useAuth.ts`
- `src/components/auth/AuthStatusCard.tsx`
- `examples/app__layout.example.tsx`
- `examples/home-usage.example.tsx`
- `examples/profile-usage.example.tsx`

## 지금 되는 것
- 게스트 / 구글 로그인 사용자 상태 구분
- 닉네임 / 프로필 이미지 / 모국어 / 관심 언어 / 소개 저장
- 무료 사용 시간(기본 90분) / 오늘 사용 시간 누적
- 앱 재실행 후 상태 복원
- 날짜가 바뀌면 일일 사용 시간 자동 초기화

## 설치 전제
이 레이어는 AsyncStorage를 씁니다.

없으면 설치:
```bash
npx expo install @react-native-async-storage/async-storage
```

## 적용 순서
1. `src/auth`, `src/components/auth` 폴더를 프로젝트에 복사
2. `examples/app__layout.example.tsx`를 참고해서 `app/_layout.tsx`에 `AuthProvider` 감싸기
3. 홈/프로필/온보딩에서 `useAuth()`로 상태 읽기
4. 기존 "Google로 가볍게 시작" 버튼은 `signInWithGoogle()`에 연결
5. 게스트 입장은 `signInAsGuest()`에 연결

## 이후 바로 이어서 할 것
- 홈 방 목록 API 연결 전에, 홈/프로필/온보딩이 모두 이 상태를 기준으로 움직이게 정리
- 실제 Google OAuth 붙일 때는 `mockGoogleLogin.ts`만 교체하면 됨
