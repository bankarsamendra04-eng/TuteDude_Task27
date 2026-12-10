# ReactJS Custom Hooks — Photo Gallery (`useFetch`)

A ReactJS photo gallery application built with Vite to demonstrate a reusable `useFetch` custom hook for fetching and managing API data.

## Overview

This project separates data-fetching logic from UI rendering by encapsulating `fetch`, loading state, error handling, and request cleanup inside a reusable `useFetch` hook. The main `App` component uses `useFetch` to retrieve 20 photo records and render them in a responsive grid.

## Purpose of `useFetch`

Repeating `useState`, `useEffect`, `fetch`, loading indicators, and error handling inside every component leads to duplicated code. `useFetch(url)` centralizes that logic into a single reusable hook that any component can call with an API URL.

### Return Values

`useFetch(url)` returns an object with three properties:

- **`data`**: The parsed JSON response returned by the API (`null` before data loads or when an error occurs).
- **`loading`**: A boolean (`true` while the request is in progress, `false` once it completes or fails).
- **`error`**: An error message string if the network request fails or returns a non-OK HTTP status (`null` when there is no error).

## Main Features

- Reusable `useFetch` custom hook in `src/hooks/useFetch.js`
- Automatic re-fetching when the `url` parameter changes
- Request cancellation via `AbortController` to avoid updating state after unmount
- Clear UI states for loading, API/network errors, empty responses, and fetched photos
- Graceful fallback image rendering if an external image host fails to load
- Responsive photo grid for desktop, tablet, and mobile viewports

## API Endpoint Used

- **Source:** [Lorem Picsum](https://picsum.photos/)
- **Endpoint:** `https://picsum.photos/v2/list?page=1&limit=20`
- **Authentication:** None required (public API)

Each returned record contains `id`, `author`, `width`, `height`, `url`, and `download_url`.

## Project Structure

```text
Task 27/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    └── hooks/
        └── useFetch.js
```

## Installation & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your browser.

4. Build for production:
   ```bash
   npm run build
   ```

## Enhancement Decisions

- **Separation of concerns:** Isolated API fetching in `src/hooks/useFetch.js` so `src/App.jsx` stays focused on rendering UI states.
- **Independent state management:** Tracked `data`, `loading`, and `error` separately so the UI can clearly distinguish between loading, failure, empty results, and success.
- **Cleanup on unmount or URL change:** Used `AbortController` inside `useEffect` to cancel stale requests and prevent state updates on unmounted components.
- **HTTP status validation:** Checked `response.ok` explicitly because `fetch` does not reject on HTTP 4xx/5xx responses.
- **Responsive layout & image resilience:** Used CSS Grid with breakpoints for desktop, tablet, and mobile, plus an `onError` SVG fallback for images in case external placeholder URLs fail to load.

## Testing

You can verify the application behavior with the following checks:

1. **Success & Loading state:** Load the app and observe the loading indicator briefly before the 20 photo cards appear.
2. **HTTP error handling:** Temporarily pass an invalid path (e.g., `https://picsum.photos/v2/invalid-endpoint`) to `useFetch` and verify the error alert appears instead of a blank page.
3. **Network error handling:** Disable network access in browser DevTools and reload to confirm the network error message is displayed.
4. **Empty response handling:** Pass an endpoint returning `[]` (e.g., `https://picsum.photos/v2/list?page=1&limit=0`) and verify `"No photos found."` is displayed.
5. **Lint & Build:** Run `npm run lint` and `npm run build` to confirm there are no lint errors or build failures.
