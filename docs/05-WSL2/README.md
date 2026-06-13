# 💻 WSL2 Hub - 개발 환경 설정

Windows 컴퓨터에서 Linux(Ubuntu) 터미널 환경을 가상화 도구 없이 네이티브에 준하는 속도로 바로 실행하여 개발할 수 있는 WSL2(Windows Subsystem for Linux 2) 설정 가이드입니다.

## 📖 핵심 설정 내용

1. **WSL2 설치 및 활성화**: Powershell 명령어를 통한 설치
2. **Ubuntu 배포판 설치**: Microsoft Store 또는 CLI 설치
3. **VS Code 원격 개발 환경(Remote-WSL) 설정**: Windows의 VS Code에서 WSL2 안의 코드를 직접 수정하는 패키지 설치
4. **리눅스 개발 도구 초기화**: `apt-get` 패키지 관리자를 이용한 `git`, `python3`, `pip3` 세팅

---

## 🛠️ 주요 복사 명령어

```bash
# Ubuntu 패키지 목록 업데이트 및 개발 도구 설치
sudo apt update && sudo apt upgrade -y
sudo apt install python3 python3-pip git -y

# 설치 확인
python3 --version
git --version
```

---

## 🔗 문서 연결망

- **선행 학습**: [📅 Curriculum Hub](file:///home/user/workspace/projects/draw/docs/01-Curriculum/README.md)
- **관련 문서**: [🐳 Docker Hub](file:///home/user/workspace/projects/draw/docs/06-Docker/README.md)
- **다음 단계**: [🐍 Python Hub 문법 배우기](file:///home/user/workspace/projects/draw/docs/02-Python/README.md)
