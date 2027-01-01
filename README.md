# Pulse · 웹 배포 실험실

버튼으로 숫자를 바꾸고 화면 하단의 커밋 번호로 배포 버전을 확인하는 정적 웹서비스입니다.

## 로컬 실행
Node.js 22와 Python 3 환경에서 아래 명령을 실행한 뒤 http://localhost:8080 을 엽니다.

```sh
node --test
node build.mjs
python3 -m http.server 8080 --directory dist
```

## GitHub Actions
PR과 main 푸시, 수동 실행에서 단위 테스트 → 정적 빌드 → 빌드 산출물 임시 HTTP 서버 검증 순으로 진행합니다. 검증이 끝나면 임시 서버는 종료됩니다.

GitHub Pages를 지원하는 저장소에서 Settings → Pages → GitHub Actions를 선택하고 Actions 저장소 변수 PAGES_ENABLED를 true로 설정하면 main에서 검증을 통과한 동일 산출물을 배포합니다. PR에서는 배포하지 않습니다.

[실행 기록](../../actions) · [실습 이슈](../../issues)
