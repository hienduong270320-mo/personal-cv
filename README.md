# Personal CV Webpage

A static personal CV webpage built with HTML, CSS, and JavaScript.

## Preview locally

Open `index.html` directly in a browser, or run a local server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Project files

- `index.html`: Page structure and content
- `css/styles.css`: Visual design and responsive layout
- `js/script.js`: Mobile navigation and footer year
- `FB_IMG_1674905580929.jpg`: Profile photo
- `CV_Duong  Van Hien.pdf`: Downloadable CV

## Cloudflare Pages deployment

1. Create a Git repository and push this project.
2. Sign in to Cloudflare Dashboard.
3. Open **Workers & Pages** and create a **Pages** project.
4. Connect the Git repository.
5. Use `/` as the build output directory.
6. Leave the build command empty because this is plain static HTML.
7. Deploy the project.
8. Add a custom subdomain in **Custom domains**.
