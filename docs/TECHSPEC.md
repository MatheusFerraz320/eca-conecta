# Conecta ECA - Technical Specification

## Stack

Frontend:

* Next.js 15
* TypeScript
* TailwindCSS
* Shadcn UI

Backend:

* Next.js Server Actions
* Route Handlers

Database:

* PostgreSQL
* Prisma ORM

Authentication:

* NextAuth

---

## Entities

### User

id
name
email
passwordHash
role

Role:

* ADMIN
* EDITOR

---

### Event

id
title
description
location
eventDate
imageUrl

---

### Article

id
title
slug
content
category
published

---

### ContactMessage

id
name
email
subject
message

---

### QuizQuestion

id
question
explanation

---

### QuizOption

id
questionId
text
isCorrect

---

## Architecture

app/
├── (public)
├── admin
├── api
├── direitos
├── eventos
├── quiz
├── contato

components/
features/
lib/
prisma/

---

## Non Functional Requirements

* Mobile first
* Accessibility
* SEO
* Server-side rendering
* Responsive layout
