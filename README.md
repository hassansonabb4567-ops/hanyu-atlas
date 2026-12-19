# 汉语图鉴 · Hanyu Atlas

面向汉语学习者的中英阿三语词典。内容涵盖日常用语、求职面试、中埃文化、谚语、成语和六个行业的常用词汇。

Search 318 entries in Chinese, Pinyin, English or Arabic. Use topic filters, save entries on your device, and practice with short quizzes.

قاموس لطلاب اللغة الصينية والخريجين. يضمّ محادثات يومية وأسئلة مقابلات وثقافة مصر والصين وأمثالًا ومصطلحات البناء والبلاستيك والغزل والنسيج والسيارات والتجارة والسياحة.

## Run locally

Open `index.html` in a modern browser. There are no build steps, third-party scripts or API keys. Pronunciation uses an available Mandarin voice on the device. Saved items stay in the current browser.

## Content

- `dictionary.js` contains the learning material in 12 topic groups. Each line starts with Chinese, Pinyin, English and Arabic separated by vertical bars. Optional fields supply example text in three languages and search aliases. Append new entries to each group to keep existing bookmark IDs stable.
- `app.js` handles search, language switching, practice and saved entries.
- `style.css` and `assets/` contain the layout, artwork and typography.

Chinese and Egyptian proverbs are paired by meaning. For cultural reading, see the references in the site footer. Font subsets are distributed under the [SIL Open Font License](assets/OFL.txt).
