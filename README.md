<p align="center">
  <img src="./.github/assets/logo.png" width="160" alt="SAR Logo" />
</p>

<h1 align="center">Sparx Reader Auto</h1>

<p align="center">
  Automates navigation and extracts readable text from Sparx Reader using Puppeteer, forming a base for AI-powered reading tools.
</p>

---

## ⚠️ Disclaimer

This project is created for **educational and technical exploration purposes only**.

It is not intended to bypass learning systems or encourage academic dishonesty.

---

## 📘 Overview

**Sparx Reader Auto** is an experimental project that explores how browser automation and AI can be used to interact with web-based reading platforms.

The project focuses on:

- Automating navigation within a reader interface  
- Extracting and processing text content  
- Building a foundation for AI-assisted reading workflows  

---

## 🧠 Goals

- Understand how modern web apps behave (React, dynamic DOM)  
- Practice browser automation using Puppeteer  
- Experiment with extracting structured text from complex layouts  
- Build a foundation for AI-powered reading assistants  

---

## ⚙️ Features (WIP)

- Automated browser control (Puppeteer)  
- Persistent user sessions  
- Reader navigation automation  
- Structured text extraction  

---

## 🛠️ Tech Stack

- Node.js  
- Puppeteer  
- JavaScript  

---

## 🚧 Development Progress

- [x] Puppeteer setup  
- [x] User state persistence  
- [x] Book opening automation  
- [x] Text extraction  
- [ ] Text chunking  
- [ ] Search / retrieval system  
- [ ] AI-assisted question answering  
- [ ] UI overlay / panel  
- [ ] New book detection  
- [ ] Error handling  

---

## 🚀 Getting Started

```bash
git clone https://github.com/sparkly-games/sparx-reader-auto
cd sparx-reader-auto
npm install
node index.js
````

> This will prompt you to login to Sparx Reader.
> Then, it will extract the current book content into `exports/sparx-book.txt`

> Requires `Node.js 18+`

> Note: `npm install` will install Chromium (or Firefox) onto your device.

---

## 📁 Project Structure

```
/lib
  browser.js
  exporter.js
index.js
```

---

## 🚀 Future Direction

The long-term goal is to evolve this into an **AI-assisted reading tool**, allowing users to:

* Ask questions about text
* Get explanations of passages
* Summarise sections

---

## 📌 Notes

This project is a work in progress and primarily intended as a **learning exercise in automation and AI integration**.
