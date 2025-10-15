Mock API server

Run:

```powershell
node server/index.js
```

This starts an Express server on port 4000 exposing `/api/login` which accepts JSON { email, password } and returns a demo token on success.
