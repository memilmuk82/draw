# 🌶️ Flask Hub - 플라스크 웹 프레임워크

Flask는 파이썬으로 작성된 가볍고 유연한 마이크로 웹 프레임워크입니다. 본 프로젝트의 추첨 시뮬레이터 로직을 웹 API 서버로 확장하거나 관리 기능을 구축할 때 주로 활용됩니다.

## 📖 핵심 학습 주제

1. **라우팅 (Routing)**: URL 주소를 파이썬 함수에 매핑하기
2. **템플릿 렌더링 (Templates)**: Jinja2를 활용한 동적 HTML 작성
3. **HTTP 요청/응답 처리**: GET/POST 데이터 수신 및 JSON 응답 반환
4. **Flask REST API 구현**: 프론트엔드와 백엔드 간의 데이터 송수신

---

## 💻 기본 코드 실습 예제

```python
from flask import Flask, jsonify, request

app = Flask(__name__)

# 임시 메모리 저장소
rosters = {
    "seed1": ["강도현", "김민수", "박민재"],
    "seed2": ["김도영", "김지우", "박소율"]
}

@app.route('/api/roster', methods=['GET'])
def get_roster():
    return jsonify(rosters)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

---

## 🔗 문서 연결망

- **선행 학습**: [🐍 Python Hub](file:///home/user/workspace/projects/draw/docs/02-Python/README.md)
- **관련 문서**: [🗄️ Database Hub](file:///home/user/workspace/projects/draw/docs/04-Database/README.md)
- **다음 단계**: [🗄️ Database Hub 연동하기](file:///home/user/workspace/projects/draw/docs/04-Database/README.md)
