# YDT Vocabulary Master

A browser-based vocabulary practice tool for students preparing for Türkiye's Yabancı Dil Testi (YDT). It brings word lists, flashcards and fill-in-the-blank exercises into one page.

[Open the app](https://flynntaggart26.github.io/Vocabulary-bank/) · [Browse the source](index.html)

## Why I made this

A friend told me that they often forgot English words and did not know how to study them. They wished someone could keep asking them questions. I made this tool to give them a place to revisit words and practice recalling their meanings.

To help select vocabulary, I used AI models to review YDT question booklets and identify words that appeared frequently. I added meanings and organized the material into flashcards and fill-in-the-blank exercises. The repository does not include a documented frequency analysis or an independently verified list of the most common YDT words. Treat the selection as a study aid, not a prediction of future exam content.

## What is inside

- **Vocabulary list** with 120 entries across four categories. Entries include Turkish meanings, English definitions and example sentences.
- **Flashcards** with typed recall, answer reveal and self-rated review scheduling based on an SM-2-style algorithm.
- **Fill-in-the-blank practice** with 128 multiple-choice questions, explanations, scoring and mistake review.
- **Study tools** including category filters, a daily goal, review history, speech synthesis and export or restore options.
- **Study tips** covering vocabulary review and question-solving approaches.

The word and question counts reflect the current arrays in `index.html`. They may change as the content is revised. Translations, examples and AI-assisted selections should be checked when accuracy matters.

## Start studying

1. Open the [live app](https://flynntaggart26.github.io/Vocabulary-bank/), or open `index.html` in a modern browser.
2. Browse or search the vocabulary list and choose a category.
3. Use the flashcards to recall a meaning, reveal the answer and rate your recall.
4. Practice with fill-in-the-blank questions and review mistakes.
5. Return to the cards that are due for review.

No account, installation or build step is required. The page can be opened locally, although the externally hosted Google font requires an internet connection. Audio depends on the browser and available system voices.

## How review data works

The application stores flashcard scheduling, review activity and the daily goal in the browser's local storage. Data belongs to that browser and device. Clearing site data can remove it.

The export controls offer a tab-separated file for flashcard data and a JSON backup. Use **Restore backup** to select a previously exported JSON file. Restoring replaces the current review progress, daily activity and goal after confirmation. Check the target application's import settings before relying on the tab-separated file. Review intervals depend on the learner's self-rating and prior review history. Daily activity uses the device's local date.

## Technology and structure

The interface, styles, vocabulary, questions and application logic are contained in a single HTML file using HTML, CSS and JavaScript. The app loads the Nunito font from Google Fonts.

```text
Vocabulary-bank/
├── index.html                    # Study interface, content and client-side logic
├── scripts/check-content.cjs     # Structural checks for words and questions
├── scripts/test-behavior.cjs     # Tests for backup restore and local dates
├── LICENSE                       # MIT license
└── README.md                     # Project overview and usage
```

## Checks

With Node.js installed, run the following from the repository root:

```sh
node scripts/check-content.cjs
node scripts/test-behavior.cjs
```

The content check validates data structure, answer options and blank markers. It does not verify translations, exam frequency or whether a question has only one plausible answer. The behavior test covers backup validation, restoration, cancellation, local date formatting and quiz selection.

## Scope and limitations

- This is an independent study tool and is not affiliated with ÖSYM.
- It does not guarantee a score, learning outcome or that listed words will appear on an exam.
- AI-assisted analysis can miss context or produce errors. Exam booklet selection, analysis method and frequency counts are not documented here.
- The project has not established evidence that its review schedule reduces study time by a particular amount.

## Feedback and content

Corrections to meanings, examples or application behavior are welcome through an issue or pull request. Include enough context and a reliable reference when suggesting a content correction. Do not post personal study data or copyrighted exam material in public issues.

The project is available under the [MIT License](LICENSE). Third-party materials, including any examination content and the externally loaded font, may have separate rights and terms.
