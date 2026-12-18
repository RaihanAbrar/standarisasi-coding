# Standarisasi Coding — Tugas Pengujian & Integrasi

![CI](https://github.com/RaihanAbrar/standarisasi-coding/actions/workflows/ci.yml/badge.svg)
![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)

## 📋 Deskripsi

Project latihan penerapan standar pengujian (AAA, FIRST) dan integrasi kode
(GitHub Actions CI) pada modul `User` dan `ShoppingCart`.

## 🛠️ Teknologi

- Node.js v20
- Jest (testing)
- ESLint (linting)
- Prettier (formatting)
- GitHub Actions (CI)

## 🚀 Cara Menjalankan

```bash
npm install
npm test
npm run test:coverage
npm run lint
npm run format:check
```

## 📊 Coverage

Coverage 100% (statements, branches, functions, lines) untuk `src/User.js`
dan `src/ShoppingCart.js`.

## 📁 Struktur

```text
src/              → source code (User.js, ShoppingCart.js)
tests/            → unit test
.github/          → CI workflow
ANALISIS.md       → analisis kasus & roadmap (Latihan 3)
```

## 👤 Author

- Nama: Raihan Abrar Hartama
- NIM: E41250214

## 📝 Catatan

- Semua test mengikuti struktur AAA (Arrange-Act-Assert)
- Penamaan test: `should [behavior] when [condition]`
- Coverage target: 80%+ (tercapai: 100%)
