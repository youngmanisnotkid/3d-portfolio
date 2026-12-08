---
title: waytouos · 시대로
banner: /works/waytouos/banner.webp
year: 2026
role: 4인 팀 총괄 · 개발 주도
tags: [Next.js, Supabase, 네이버 지도 API, Gemini API, Claude Code]
link: https://waytouos.vercel.app
---

서울시립대 캠퍼스와 학생 자취 생활권(휘경1·2동, 전농2동)을 한 지도에 담은 길찾기 웹서비스입니다. 일반 지도 앱은 건물 앞에서 안내가 끝나지만, 시대로는 **건물 안을 가로지르는 경로**와 **호실까지의 실내 길**을 이어서 안내합니다.

## 왜 만들었나

학생들은 "307호로 와"라고 말하는데, 지도 앱은 호실도, 건물 사이 지름길도 모릅니다. 학생들만 아는 암묵지를 데이터로 만들어 누구나 쓸 수 있게 하는 것이 목표였습니다.

## 주요 기능

- 건물 내부를 통과하는 건물 간 최단 경로 + 예상 시간
- 실내 도면 26개 건물의 강의실 ↔ 강의실 경로
- ☔ 비 오는 날 경로(지붕 없는 구간 가중치), ♿ 배리어프리 경로(계단 제외)
- 교과목 API로 시간표를 만들고 요일별 이동 동선 표시, 지금 빈 강의실 찾기
- 공지에 적힌 장소를 Gemini가 읽어 지도에 표시하고 바로 길찾기
- 한국어 · English · 日本語 · 中文

<figure>
  <img src="/works/waytouos/01.webp" alt="실내에서 이어지는 길찾기 화면" loading="lazy" />
  <figcaption>미래관 33-208에서 중앙도서관까지: 건물 안 2층 → 계단 → 정문 → 바깥 길을 한 번에 안내합니다.</figcaption>
</figure>

<figure>
  <img src="/works/waytouos/02.webp" alt="비 오는 날 실내 우선 경로 화면" loading="lazy" />
  <figcaption>비 오는 날 옵션: 창공관을 지나가며 비 맞는 구간이 517m에서 465m로 줄어듭니다.</figcaption>
</figure>

<figure>
  <img src="/works/waytouos/03.webp" alt="미래관 실내 지도와 장애편의시설 정보" loading="lazy" />
  <figcaption>미래관 1층 실내 지도와 건물 정보(경사로, 승강기, 장애인화장실).</figcaption>
</figure>

<figure>
  <img src="/works/waytouos/04.webp" alt="지금 빈 강의실 찾기 화면" loading="lazy" />
  <figcaption>고른 시간(화요일 6교시)에 비어 있는 강의실 193곳을 건물별로 보여 줍니다.</figcaption>
</figure>

## 역할 나누기

<div class="wk-split">
<section class="wk-split-me">
<h4>제가 정한 것</h4>
<ul>
<li>기능 우선순위, "현장이 도면보다 정답" 원칙</li>
<li>직선 복도·직각 꺾임 규칙</li>
<li>배포·DB 변경 승인</li>
<li>피난안내도 사진으로 현장 검증</li>
</ul>
</section>
<section class="wk-split-ai">
<h4>AI·팀원이 한 것</h4>
<ul>
<li>코드 작성, 수정안 제시 <span>Claude Code</span></li>
<li>도면(DWG) → 실내 지도 변환 파이프라인</li>
<li>데이터 수집·전처리 <span>팀원</span></li>
</ul>
</section>
</div>

## 결과

- 실내 지도 자동 검사 오류 **49 → 0**
- 미래관 대각선 길 **62 → 0**
- 피난안내도 사진 15장으로 바로잡은 층·호실 **33곳**
- Claude Code로 이끈 커밋 **144개**
