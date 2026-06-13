# 🐳 Docker Hub - 컨테이너 가상화

Docker는 애플리케이션을 신속하게 구축, 테스트 및 배포할 수 있도록 지원하는 소프트웨어 플랫폼입니다. 본 추첨 시뮬레이터 또는 웹서버 프로젝트를 패키징하고 일관된 운영체제 독립적인 상태로 실행하기 위해 활용됩니다.

## 📖 핵심 학습 주제

1. **컨테이너 vs 가상머신(VM)**: 가볍고 격리된 파일시스템 실행 흐름 이해
2. **Dockerfile 작성**: 애플리케이션을 이미지로 빌드하기 위한 레시피 정의
3. **Docker Compose**: 여러 개의 컨테이너(웹서버 + DB)를 하나의 명령어로 정의하고 동시에 실행
4. **볼륨(Volume)과 네트워크**: 데이터 영구 보존 및 컨테이너 간의 사설 네트워킹

---

## 🛠️ Dockerfile 작성 예시

```dockerfile
# 파이썬 경량 런타임 이미지 사용
FROM python:3.10-slim

# 작업 디렉터리 설정
WORKDIR /app

# 의존성 복사 및 설치
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 소스코드 전체 복사
COPY . .

# 실행 포트 노출 및 실행 명령 지정
EXPOSE 5000
CMD ["python", "app.py"]
```

---

## 🔗 문서 연결망

- **선행 학습**: [💻 WSL2 Hub](file:///home/user/workspace/projects/draw/docs/05-WSL2/README.md)
- **관련 문서**: [🗄️ Database Hub](file:///home/user/workspace/projects/draw/docs/04-Database/README.md)
- **다음 단계**: [🐙 GitHub Hub로 협업하기](file:///home/user/workspace/projects/draw/docs/07-GitHub/README.md)
