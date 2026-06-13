# 🐍 Python Hub - 파이썬 개발 가이드

파이썬은 간단하면서도 강력한 범용 프로그래밍 언어입니다. 본 허브에서는 기본 문법부터 구조적 웹 서버(Flask)와 연결하기 위한 기초 지식을 쌓습니다.

## 📖 핵심 학습 주제

1. **기초 문법 및 자료형**: 변수, 문자열, 리스트, 딕셔너리
2. **제어문**: `if` 조건문, `for`/`while` 반복문
3. **함수와 모듈**: 재사용 가능한 코드 정의, 외부 라이브러리 사용
4. **객체 지향 프로그래밍**: 클래스, 인스턴스, 상속

---

## 💻 기본 코드 실습 예제

```python
# 학생 정보를 담은 딕셔너리와 시드 구분 예시
student_roster = {
    "name": "김민수",
    "seed": 1,
    "is_drawn": False
}

def print_student_info(student):
    leader_marker = "👑" if student["seed"] == 1 else "⭐"
    print(f"{leader_marker} {student['name']} (Seed {student['seed']})")

print_student_info(student_roster)
```

---

## 🔗 문서 연결망

- **선행 학습**: [💻 WSL2 Hub](file:///home/user/workspace/projects/draw/docs/05-WSL2/README.md)
- **관련 문서**: [🛠️ Resources Hub](file:///home/user/workspace/projects/draw/docs/99-Resources/README.md)
- **다음 단계**: [🌶️ Flask Hub로 이동](file:///home/user/workspace/projects/draw/docs/03-Flask/README.md)
