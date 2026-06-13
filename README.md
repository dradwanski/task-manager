# Task Manager

Aplikacja webowa typu SPA do zarzadzania zadaniami zespolowymi.

## Technologie

- Frontend: React + Vite
- Backend: Node.js + Express
- Autoryzacja: JWT
- Dane tymczasowe: plik JSON po stronie backendu

## Uruchomienie backendu

cd backend
npm install
npm run dev

Backend dziala pod adresem: http://localhost:5000

## Uruchomienie frontendu

cd frontend
npm install
npm run dev

Frontend dziala pod adresem: http://localhost:5173

## Funkcje MVP

- rejestracja uzytkownika
- logowanie uzytkownika
- ochrona widoku dashboardu
- dodawanie zadan
- edycja zadan
- usuwanie zadan
- zmiana statusu zadania
- filtrowanie zadan
- przypisanie zadania do osoby

## Uwaga

Na tym etapie dane sa zapisywane lokalnie w pliku backendu. Integracja z MongoDB moze zostac dodana w kolejnym etapie.
