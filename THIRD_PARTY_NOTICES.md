# Third-party notices

Components bundled into the published extension (`.vsix`). Development-only dependencies are not listed.

| Component | Version | License | Where |
|---|---|---|---|
| [PDF.js](https://github.com/mozilla/pdf.js) by Mozilla Foundation | see `pdfjs.lock.json` | Apache-2.0 | `vendor/pdfjs/` (with `LICENSE`) |
| Adobe CMap resources (via PDF.js) | n/a | BSD-3-Clause | `vendor/pdfjs/web/cmaps/` |
| Foxit standard fonts (via PDF.js) | n/a | see `vendor/pdfjs/web/standard_fonts/LICENSE_FOXIT` | `vendor/pdfjs/web/standard_fonts/` |
| Liberation fonts (via PDF.js) | n/a | GPL-2.0 with font exceptions, see `LICENSE_LIBERATION` | `vendor/pdfjs/web/standard_fonts/` |
| QuickJS and PDF.js QuickJS bindings (via PDF.js) | n/a | MIT, see `LICENSE_QUICKJS` and `LICENSE_PDFJS_QUICKJS` | `vendor/pdfjs/web/wasm/` |
| [vscode-pdf](https://github.com/mathematic-inc/vscode-pdf) by Mathematic Inc (derived code) | commit in `pdfjs.lock.json` | Apache-2.0 | `src/extension/editor/`, `src/extension/util/`, `src/shared/escapeAttribute.ts`, `src/webview/main.ts`, `media/webview.css` |
| [pdf-lib](https://github.com/Hopding/pdf-lib) | see `package.json` | MIT | bundled into `dist/extension.js` |
| [docx](https://github.com/dolanmiu/docx) | see `package.json` | MIT | bundled (lazy chunk) |
| [pdfmake](https://github.com/bpampuch/pdfmake) | see `package.json` | MIT | bundled (lazy chunk) |
| [SVG-to-PDFKit](https://github.com/pdfmake/svg-to-pdfkit) | 0.2.0 | MIT | pdfmake browser bundle |
| [PDFKit](https://github.com/foliojs/pdfkit) | 0.21.0 | MIT | pdfmake browser bundle |
| [fontkit](https://github.com/foliojs/fontkit) | 3.0.0 | MIT | pdfmake browser bundle |
| Roboto (via pdfmake `vfs_fonts`) by Christian Robertson / Google | n/a | Apache-2.0 | bundled (lazy chunk) |
| [marked](https://github.com/markedjs/marked) | see `package.json` | MIT | bundled into `dist/extension.js` |

## MIT notices for SVG-to-PDFKit, PDFKit and fontkit

- SVG-to-PDFKit: Copyright (c) 2019-2022 alafr. Copyright (c) 2026 liborm85.
- PDFKit: Copyright (c) 2014 Devon Govett.
- fontkit: Copyright (c) 2014-present Devon Govett.

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
