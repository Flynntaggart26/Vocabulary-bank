# ✨ YDT Vocabulary Master

A modern, interactive vocabulary learning app for **Turkish YDT (Yabancı Dil Testi)** students preparing for B2–C1 academic English.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

## ✨ Features

### 📖 Words (Kelimeler)
- **120 B2–C1 academic vocabulary words** across 4 categories
- Modern card-based layout with search and category filters
- Turkish meanings, English definitions, example sentences, and Turkish translations
- Category and level badges (B2, C1)

### 🃏 Flashcards — SM-2 v2 Spaced Repetition (NEW)
- **Type your answer before revealing** — active recall with typing area + 3D flip
- **Anki SM-2 from scratch (vanilla JS):** 4 grades → `Again (1d) / Hard (~3d) / Good (~7d) / Easy (~14d)` with live interval preview. Algorithm: `EF += 0.1 - (5-q)*(0.08+(5-q)*0.02)` (min 1.3), interval 1→6→×EF, due = today+interval.
- **Due-first mode:** Words due today / overdue shown first (sorted by `due`), `New` badge for unseen, `Mature` for reps≥3. Stored in `localStorage: ydt-sm2-v2` (`ef, interval, reps, due, lapses` per word).
- Category / All modes, Shuffle, Review Difficult (lapses & due), Prev/Next
- Progress bar + **New / Due / Mature** stats (replaces Known/Learning)
- Collapsible **“How SM-2 works”** panel with formula + example (`ambiguity` 1d→6d→15d)

### 📝 Fill the Blank (Boşluk Doldurma)
- **130+ exam-style multiple-choice questions** — one for every vocabulary word
- Anti-cheat system: all options are from the learned vocabulary list
- Detailed explanations with Turkish translations after each answer
- Score tracking, question counter, and progress bar
- Review mistakes feature
- Configurable quiz length (10, 15, 20, or all questions)

### 💡 Key Tips (Önemli İpuçları)
- 5 comprehensive tip categories with bilingual (English/Turkish) advice
- How to memorize B2–C1 vocabulary
- Flashcard effectiveness strategies
- Fill-in-the-blank solving techniques
- Real YDT exam strategies
- Common mistakes Turkish students make

---

## 📚 Vocabulary Categories

| Category | Level | Words | Focus |
|----------|-------|-------|-------|
| **Advanced** | C1 | 30 | Academic reasoning, research, argumentation |
| **Useful Vocabulary** | B2–C1 | 30 | Exam verbs, academic actions, analysis |
| **Lifesavers** | B2–C1 | 30 | Connectors, transitions, logical relationships |
| **Core YDT** | B2 | 30 | Fundamental academic vocabulary |

---

## 🚀 Getting Started

Simply open `index.html` in any modern web browser. No server required.

---

## 📱 Responsive Design

Works on desktop, laptop, tablet, and mobile.

---

## 🧠 SM-2 Algorithm — How It Works (v2)

**Why:** “Still Learning” wastes time on easy words. SM-2 pushes easy words to weeks, keeps hard words daily — 3× less study.

```js
// 0-5 scale; we expose 1=Again, 3=Hard, 4=Good, 5=Easy
EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)) // min 1.3
if q < 3: reps=0, interval=1, lapses++          // Again → tomorrow
else:
  if reps==0: interval=1
  else if reps==1: interval=6
  else interval=round(prevInterval * EF)
  reps++
due = today + interval * 86400000
```

Stored per word: `{ef:2.5, interval:0, reps:0, due:0, lapses:0, seen:0}` in `localStorage`. Preview on buttons is computed *before* you tap.

### v2.1 — 4 Extra Features (copyright-safe, original)

**1. 🚩 Leech Detector** — `lapses≥3` or `EF<1.6` → `LEECH` badge (dark purple/red) on card front/back + red warning on back + count in heatmap header. `Review Difficult` now shows leeches first. No data copying, pure SM-2 logic.

**2. 🔥 Streak + Daily Goal + Heatmap** — Daily goal (default 20, editable ⚙), streak ring (conic-gradient `var(--pct)`), 14-day heatmap (5 levels `l1`→`l5` based on reviews/day), `localStorage: ydt-daily` + `ydt-goal`. Shown under Due/All toggle. 100% offline, no tracking.

**3. 🔊 Audio Pronunciation** — `🔊` button on each card (front & back) calls `SpeechSynthesisUtterance` (`en-US`, rate 0.9, picks English voice). **No copyrighted MP3**, uses OS voice (Web Speech API, built-in). `speechSynthesis.cancel()` prevents overlap.

**4. ⬇ Anki Export + Backup** — `⬇ Anki CSV` → `ydt_anki_sm2.tsv` (tab-separated, header `word turkishMeaning ... ef interval reps due lapses`, ready for Anki import), `↗ Backup` → `ydt_sm2_backup.json` (`sm2, daily, goal`). Both 100% your data, no scrape.

## 🏗️ Technical Details

- **Single HTML file** — no build tools or dependencies
- **Pure HTML/CSS/JavaScript** — SM-2 is ~40 lines vanilla JS, zero deps, explained in-code (`sm2Update`, `previewInterval`)
- **Zero dependencies** — works offline
- **Nunito font** — modern, friendly typography
- **CSS animations** — card fade-ins, 3D flashcard flips, page transitions, hover effects
- **Google Fonts** — loaded from CDN for beautiful typography

---

## 📁 Project Structure

```
ydt-vocabulary-master/
├── index.html    # Complete single-page application
└── README.md     # This file
```

---

## 🎓 For YDT Students

- Master **120 essential B2–C1 vocabulary words**
- Practice with **130+ fill-in-the-blank questions**
- Learn **connector words** crucial for reading comprehension
- Build **exam strategies** through practical tips
- Track your progress and focus on weak words

---

## 📄 License

Open source — available for educational purposes.

---

Built with ❤️ for Turkish YDT students.
