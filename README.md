# Rajan Subedi · Frontend developer

[**Visit the portfolio**](https://www.subedirajan.com.np/) · [Selected projects](https://www.subedirajan.com.np/#projects) · [Experience and education](https://www.subedirajan.com.np/#experience)

![React](https://img.shields.io/badge/React-252943?logo=react&logoColor=white) ![Material UI](https://img.shields.io/badge/Material%20UI-252943?logo=mui&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-252943?logo=threedotjs&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-252943?logo=vite&logoColor=white)

[![Homepage with an interactive desk illustration](docs/screenshots/home.png)](https://www.subedirajan.com.np/)

## Project gallery

| Case study | Live site | Source |
| --- | --- | --- |
| [Myagdi Jyotish Sewa](https://www.subedirajan.com.np/projects/myagdi-jyotish-sewa/) | [Browse consultations](https://myagdi-jyotish-sewa.vercel.app/) | [GitHub](https://github.com/subedi1680/myagdi-jyotish-sewa) |
| [JobBridge](https://www.subedirajan.com.np/projects/jobbridge/) | [Explore roles](https://jobbridge-rajan.vercel.app/) | [GitHub](https://github.com/subedi1680/JobBridge) |
| [CHAUTARI](https://www.subedirajan.com.np/projects/chautari/) | [Read discussions](https://chautarii.vercel.app/) | [GitHub](https://github.com/subedi1680/CHAUTARI) |
| [eMATADAN](https://www.subedirajan.com.np/projects/ematadan/) | [Try a practice ballot](https://www.subedirajan.com.np/demos/ematadan/) | [GitHub](https://github.com/subedi1680/eMATADAN) |

The three team demos use fictional data. Their free servers may need about a minute to start.

<details>
<summary>Mobile preview</summary>

![Phone view with navigation, the desk and the first project](docs/screenshots/mobile.png)

</details>

## Local development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Edit project links and screenshots in `src/content.js` and case studies in `src/studies.js`. Pair each 1800 × 1260 WebP in `src/assets/projects/` with an 860 × 602 version of the same name in `compact/`. Galleries support swiping, arrow keys and full-resolution viewing.

The hero starts with a still render. Moving a fine pointer over the visible hero loads the Three.js scene on demand. Reduced motion, touch-only input and data saver keep the lightweight version.

## Verify and publish

```sh
npm run lint
npm run build
npm run preview
```

The build prerenders the homepage and case studies with metadata, structured data, [sitemap.xml](https://www.subedirajan.com.np/sitemap.xml) and robots.txt. The eMATADAN startup page stays outside the sitemap.

After checking the build, `npm run deploy` publishes the current `dist/` to the GitHub Pages branch. The public domain comes from `public/CNAME`.
