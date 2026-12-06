# AlgoGarden DSA

An interactive, local-first classroom for learning data structures and algorithms through animated operations.

The layout adapts to desktop, tablet, and phone screens. On smaller screens, lesson navigation becomes a swipeable row, the workbench stacks below the animation, and code/playback controls use larger touch targets.

## Start here

1. Extract the ZIP.
2. Open the extracted project folder in VS Code.
3. Open `index.html` in a browser. For the smoothest editing workflow, run it with VS Code's **Live Server** extension.

Keep the HTML, CSS, JavaScript, manifest, and icon files together in the project folder; `index.html` loads the CSS and scripts by relative filename. Start the site with VS Code Live Server (recommended) or another local HTTP server. No package installation or build step is required. The site runs in your browser. Google Fonts load online; system fonts are used offline.

## Find a lesson

Use the lesson search at the top of the sidebar, or pick a topic under **Data Structures** or **Algorithms**. On a phone, swipe the lesson pills below the top bar. Choose an operation and adjust its inputs. Press **Enter in any operation input** or select **Play this task** to start. Use the playback controls to pause, move one step backward or forward, or change speed.

Keyboard shortcuts:

- `/` focuses lesson search.
- `Space` plays or pauses the current animation when you are not typing in a field.
- `Ctrl+Enter` (or `⌘+Enter`) runs the selected operation or code animation.
- `Enter` in an operation input runs that operation.
- `Escape` clears an active lesson search or returns from code mode.

Array insertion increases the number of stored values by one. It does not increase capacity when there is a free slot. If the array is full, the animation shows a resize and doubles the capacity before shifting and inserting. The visualizer keeps length and capacity separate.

Array inputs accept mixed values, for example `12, mango, true, null`, or a JSON array such as `[12, "mango", true]`. Quote text that looks numeric, such as `"007"`, to keep it as text. Sorting requires numbers only.

## Lessons

Arrays, linked lists, stacks, queues, binary search trees, graphs, hash tables, min-heaps, tries, searching, sorting, recursion, and Big O. Each structure includes a guided create flow and common operations; sorting offers ten algorithms, including Bubble, Selection, Insertion, Merge, Quick, Heap, Counting, Radix, Bucket, and Tim Sort.

## Execute code

Choose **Visualize code** and select **JavaScript · Run code**. The program runs in a disposable Web Worker with a three-second limit and no DOM or network access. Simple array declarations are automatically tracked. Helper APIs are available for arrays, stacks, queues, linked lists, binary search trees, heaps, graphs, hash tables, and tries.

Each tracked mutation records its real post-operation state. Use Play, Pause, Previous, Next, and the speed control to inspect the frames. Python, Java, C++, C#, Go, Rust, and pseudocode remain available in line preview mode; those languages are not executed.

## Textbook references

Operation explanations and complexity notes are aligned to Pat Morin's Open Data Structures. The current lesson shows a section reference below its pseudocode. References point to chapters on array-based lists, linked lists, stacks, queues, trees, graphs, hashing, heaps, and asymptotic analysis.

## Project files

- `index.html` — page structure and controls.
- `styles.css` and `usability.css` — responsive styling.
- `app.js` — core lessons and playback.
- `enhancements.js` — extended data structures, operation animations, guided creation, sorting, and code visualization.
- `array-types.js` — mixed-type array input and type-preserving animation values.
- `usability.js` — grouped/searchable navigation, mobile lesson access, and keyboard shortcuts.

## Teacher tools (new)

Open **Teacher tools** (bottom-right, or press `?`):

- **Projector mode** and **text size** for classroom screens.
- **Predict first** pauses each animation until students guess, then you press Reveal.
- **Copy lesson link** shares an exact lesson (`index.html#lesson-sorting`).
- **Print worksheet** builds a printable page from the open lesson and the tasks you ran.
- **Quick check** generates three multiple-choice questions for the open lesson.
- Dark mode (◐), ← → stepping, and a result celebration animation.
- Installable and offline-capable when hosted over HTTPS or localhost (`sw.js`, `manifest.webmanifest`). Bump `VERSION` in `sw.js` after editing files.
