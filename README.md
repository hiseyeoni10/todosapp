# 도쿄 로컬노트 (Tokyo Local Note)

12월 도쿄 여행(하라주쿠, 긴자, 시부야, 이케부쿠로)을 위한 맛집·관광지 소개 사이트

## 기술 스택
- AWS EC2 (Ubuntu), Node.js, Express, EJS, mysql2, MariaDB, pm2

## 주요 기능
- 지역별 장소 목록, 카테고리 필터, 검색, 평점순 정렬
- 장소 등록 / 수정 / 삭제, 가봤어요 체크
- 장소별 후기 작성 / 삭제, 평균 별점

## DB 구조
- areas (지역) 1 : N places (장소) 1 : N reviews (후기)

## 실행
npm install, db.js에 DB 접속 정보 입력(저장소에는 포함하지 않음), node app.js
