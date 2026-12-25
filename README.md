# Hekl – hekl.kerfi.pro

Íslenskur heklkennsluvefur. Statískur, án gagnagrunns og án utanaðkomandi pakka.

- `content/verkefni/*.json`: eitt verkefni í hverri skrá. `r` lýsir hverri umferð sem `[endurtekningar, lykkjur inn, lykkjur út]` svo `test.js` geti sannreynt lykkjufjöldann.
- `content/adferdir.json`: aðferðirnar á hverju stigi.
- `content/myndbond.json`: öll myndbönd (YouTube). `content/ordalisti.json`: heklorð á íslensku og ensku.
- `src/draw.js`: allar teikningar. `src/style.css` og `src/app.js`: útlit og virkni.

`node test.js` sannreynir lykkjufjölda, tengla og myndbandatilvísanir. `node build.js` býr til vefinn í `dist/`.
Þegar breyting fer á `main` keyrir GitHub prófin og birtir vefinn.

Uppskriftirnar eru frumsamdar og reiknaðar, en hafa ekki verið prufuheklaðar.
