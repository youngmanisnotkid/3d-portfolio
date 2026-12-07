---
title: waytouos · 시대로
year: 2026
role: Team lead (4) · led development
tags: [Next.js, Supabase, Naver Maps API, Gemini API, Claude Code]
link: https://waytouos.vercel.app
---

A wayfinding web service that puts the University of Seoul campus and the neighbourhoods where students live on one map. Ordinary map apps stop at the building entrance; waytouos keeps going, with **routes that cut through buildings** and **indoor directions down to the room number**.

## Why

Students say "meet me in room 307", but map apps know neither room numbers nor the shortcuts between buildings. The goal was to turn that student-only knowledge into data anyone can use.

## Features

- Shortest building-to-building routes that pass through buildings, with time estimates
- Room-to-room routes inside 26 buildings with floor plans
- ☔ Rainy-day routes (uncovered stretches weighted) and ♿ barrier-free routes (no stairs)
- Timetables from the university course API, daily walking plans and empty-room finder
- Gemini reads campus notices, pins the place on the map and starts directions
- Korean · English · Japanese · Chinese

## What I decided / what AI did

| I decided | Done with AI and the team |
| --- | --- |
| Feature priorities; "the site beats the floor plan" | Writing code and proposing fixes (Claude Code) |
| Straight-corridor and right-angle rules; approving deploys and DB changes | Floor plan (DWG) → indoor map pipeline |
| Field-checking against evacuation-plan photos | Data collection and preprocessing (teammates) |

## Results

- Indoor-map validation errors **49 → 0**
- Diagonal paths in Mirae Hall **62 → 0**
- **33** floors and rooms corrected from 15 evacuation-plan photos
- **144** commits led with Claude Code
