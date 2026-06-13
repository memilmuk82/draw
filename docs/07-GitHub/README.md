# 🐙 GitHub Hub - 버전 관리 및 협업 전략

Git과 GitHub은 분산 버전 관리 시스템으로, 여러 명의 개발자가 하나의 소스코드를 조율하며 협업하고 릴리즈할 수 있도록 도와줍니다.

## 📖 핵심 협업 워크플로우

1. **로컬 저장소 커밋**: `git add`, `git commit`을 통한 작업 내용 단위 저장
2. **원격 저장소 동기화**: `git push`, `git pull`을 통한 소스 변경 사항 주고받기
3. **브랜치(Branch) 전략**: 기능 개발용 `feature` 브랜치를 생성하고 머지하는 흐름
4. **Pull Request (PR)**: 작업한 내용을 팀원에게 코드 리뷰 요청하고 `main` 브랜치에 안전하게 병합

---

## 🛠️ 브랜치 협업 시나리오 예시

```bash
# 새로운 기능 개발을 위한 브랜치 생성 및 전환
git checkout -b feature/teacher-rigging-matrix

# 코드 수정 후 커밋 등록
git add app.js index.html
git commit -m "feat: add individual presenters rigging queue to console"

# 원격 저장소에 업로드 후 PR 열기
git push origin feature/teacher-rigging-matrix
```

---

## 🔗 문서 연결망

- **선행 학습**: [📅 Curriculum Hub](file:///home/user/workspace/projects/draw/docs/01-Curriculum/README.md)
- **관련 문서**: [🐳 Docker Hub](file:///home/user/workspace/projects/draw/docs/06-Docker/README.md)
- **다음 단계**: [🚀 Project Hub 팀 프로젝트 가이드](file:///home/user/workspace/projects/draw/docs/09-Projects/README.md)
