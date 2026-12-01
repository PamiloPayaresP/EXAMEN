# Project memory

## Product intent & audience

- Educational/quiz app (likely exam prep) for university-level software engineering or systems students.
- Content is in Spanish.

## Brand personality & voice

- Practical, academic, straightforward Spanish-language UI.

## Visual design & UX direction

- Subjects displayed in a panel/cards ("panel de materias") with icons.
- An icon-labels list maps display labels to subjects and must stay in sync when subjects are added or removed.

## Decisions, constraints & rationale

- Subjects are centralized in a single subjects file with associated question-bank files per subject.
- Removed subjects: Arquitectura de Software, Programación distribuida, Robótica.
- Remaining subjects (4): Administración y Emprendimiento, Seguridad de Software, Sistemas de Información Gerencial, Ingeniería Económica.
- When a subject is deleted, its question-bank file and all icon-label references must also be cleaned up.
- Build verification is expected after structural changes.
- Project uses Windows line endings; multi-line regex edits may fail, so full-file rewrites are a fallback.

## Open questions & assumptions

- Exact app name and quiz/assessment flow details are not yet confirmed.
- Whether question banks for the remaining subjects follow a consistent schema/format is assumed but not verified.
- Unclear if subjects are semestral or curated; current set may be a subset.