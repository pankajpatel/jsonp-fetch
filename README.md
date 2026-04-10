# jsonp-fetch

A simple library to fetch JSONP data using the Fetch API.

## Installation
You can install jsonp-fetch using 

- npm:

  ```bash
  npm install jsonp-fetch
  ```
- yarn:

  ```bash
  yarn add jsonp-fetch
  ```
- pnpm:

  ```bash
  pnpm add jsonp-fetch
  ```
- bun:

  ```bash
  bun add jsonp-fetch
  ```
- deno:

  ```bash
  deno install --allow-net https://deno.land/x/jsonp_fetch@1.0.0/mod.ts
  ```
- CDN:

  ```html
  <script src="https://cdn.jsdelivr.net/npm/jsonp-fetch/dist/jsonp-fetch.js"></script>
  ```

## Usage

```javascript
import jsonpFetch from 'jsonp-fetch';
jsonpFetch('https://example.com/data?callback=?')
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error('Error fetching JSONP data:', error);
  });
```
