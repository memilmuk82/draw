# 🗄️ Database Hub - 데이터베이스 및 ORM

데이터를 파일이나 변수가 아닌 정형화된 공간에 안전하게 저장하고 조회하는 방법을 배웁니다. SQLite 파일 데이터베이스와 SQLAlchemy ORM 라이브러리를 다룹니다.

## 📖 핵심 학습 주제

1. **관계형 데이터베이스 (RDB)**: 테이블, 행(Row), 열(Column), 기본키(PK) 개념
2. **SQL 기본**: `SELECT`, `INSERT`, `UPDATE`, `DELETE` 핵심 쿼리문
3. **SQLAlchemy ORM**: SQL 문법을 파이썬 객체 및 클래스로 래핑하여 작성하기
4. **마이그레이션**: 데이터 모델 변경 이력 관리하기

---

## 💻 기본 코드 실습 예제

```python
from flask_sqlalchemy import SQLAlchemy
from flask import Flask

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///ucl_draw.db'
db = SQLAlchemy(app)

class Student(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), nullable=False)
    seed = db.Column(db.Integer, default=1)
    is_drawn = db.Column(db.Boolean, default=False)

    def __repr__(self):
        return f'<Student {self.name} - Seed {self.seed}>'
```

---

## 🔗 문서 연결망

- **선행 학습**: [🌶️ Flask Hub](file:///home/user/workspace/projects/draw/docs/03-Flask/README.md)
- **관련 문서**: [🐍 Python Hub](file:///home/user/workspace/projects/draw/docs/02-Python/README.md)
- **다음 단계**: [🚀 Project Hub 또는 실습 시작](file:///home/user/workspace/projects/draw/docs/09-Projects/README.md)
