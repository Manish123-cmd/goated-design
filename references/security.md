# Security: auth, JWT and login limits

Apply this whenever the site has a login, signup, account area, admin area, contact form or any backend. A beautiful site with a weak login is not a professional site.

If the site is purely static (HTML, CSS, JS, no server), it **cannot** have real authentication. Don't build a fake login that checks a password in JavaScript. Tell the user that a backend (or an auth service such as Auth0, Clerk, Supabase Auth or Firebase Auth) is needed, and build the UI ready for it.

## Passwords

- Hash with **Argon2id** (preferred) or **bcrypt with cost 12 or more**. Never store plain text, MD5, SHA-1 or unsalted SHA-256.
- Minimum length 8, allow at least 64 characters, allow all characters including spaces. Don't force arbitrary composition rules. If you can, reject passwords found in breach lists (the Have I Been Pwned range API).
- Compare hashes with the library's verify function, which is constant-time.

## JWT tokens

| Rule | Detail |
|---|---|
| Short-lived access token | Expires in 10–15 minutes (`exp`) |
| Refresh token | 7–30 days, **rotated on every use**, stored server-side as a hash so it can be revoked. Reuse of an old refresh token revokes the whole session family |
| Storage | Put tokens in **`HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict`) cookies**. **Never** in `localStorage` or `sessionStorage`, where any XSS can steal them |
| Algorithm | Pin it when verifying: `algorithms=["HS256"]` or `["RS256"]`/`["EdDSA"]`. Never accept `none`, and never let the token header choose the algorithm |
| Secret | At least 256 random bits from an environment variable (`JWT_SECRET`), never hard-coded and never committed. `.env` stays in `.gitignore` |
| Claims | Verify `exp`, `iss` and `aud`. Include `sub` (user id) and `jti` (token id). No passwords, emails or other personal data in the payload, because it is only encoded, not encrypted |
| Authorisation | Check roles and permissions on the server for every request. Never trust a role or user id sent by the client |
| Logout | Clear the cookies and revoke the refresh token (and add the access token's `jti` to a deny-list until it expires if logout must be immediate) |

## Login rate limiting (required on every login page)

- **Per IP:** at most 5 failed logins per 15 minutes. Answer with HTTP `429` and a `Retry-After` header.
- **Per account:** after 5 failures, add a growing delay (1s, 2s, 4s…). After 10 failures in an hour, lock the account for 15 minutes and email the owner. Count by account as well as IP, so an attacker can't just rotate IPs.
- Add a CAPTCHA (Cloudflare Turnstile, hCaptcha) after 3 failures if the site is public.
- Return the same generic message for a wrong email and a wrong password ("Email or password is incorrect"). Don't reveal which accounts exist on login, signup or password reset.
- Also rate-limit signup, password reset, email verification and any contact form (for example 3–5 requests per hour per IP).

Express (Node):

```js
import rateLimit from "express-rate-limit";
import helmet from "helmet";
app.use(helmet());
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, skipSuccessfulRequests: true, standardHeaders: "draft-7", legacyHeaders: false,
  message: { error: "Too many login attempts. Try again in 15 minutes." } });
app.post("/api/auth/login", loginLimiter, login);

// issue tokens as cookies
res.cookie("access_token", access, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 15 * 60 * 1000, path: "/" });
res.cookie("refresh_token", refresh, { httpOnly: true, secure: true, sameSite: "strict", maxAge: 14 * 864e5, path: "/api/auth/refresh" });

// verify
jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"], issuer: "recipe-finder", audience: "recipe-finder-web" });
```

Flask (Python):

```python
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
limiter = Limiter(get_remote_address, app=app, storage_uri=os.environ.get("REDIS_URL", "memory://"))

@app.post("/api/auth/login")
@limiter.limit("5 per 15 minutes")
def login(): ...

# verify (PyJWT)
jwt.decode(token, os.environ["JWT_SECRET"], algorithms=["HS256"], audience="recipe-finder-web", issuer="recipe-finder")
```

Use Redis (or another shared store) for limiter state in production. In-memory counters reset on restart and are not shared between server instances.

## Login and signup UI

- `<form method="post">` with labelled inputs, `autocomplete="email"`, `autocomplete="current-password"` (login) or `autocomplete="new-password"` (signup), and a show/hide password toggle.
- Disable the submit button and show a spinner while the request is in flight, so it can't be submitted twice.
- On `429`, show the wait time from `Retry-After` as a countdown ("Too many attempts. Try again in 14:32") and keep the button disabled until then.
- Show errors inline with `aria-live="polite"`, in the generic wording above.
- Show a password-strength meter on signup, and confirm the email before granting full access when the site handles anything sensitive.
- Password reset links are single-use and expire in 15–30 minutes.

## Everything else

- **HTTPS everywhere,** with HSTS (`Strict-Transport-Security: max-age=31536000; includeSubDomains`).
- **Security headers:** `Content-Security-Policy` (start with `default-src 'self'` and allow only the CDNs you use, such as fonts.googleapis.com, fonts.gstatic.com, cdn.jsdelivr.net and images.unsplash.com), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `frame-ancestors 'none'` in the CSP. Use `helmet` in Express or `flask-talisman` in Flask.
- **CSRF:** with cookie-based auth, `SameSite` plus a CSRF token (double-submit cookie or a per-session token) on every state-changing request.
- **CORS:** an explicit allowlist of your own origins. Never `*` together with credentials.
- **Input:** validate on the server (types, lengths, formats) with a schema library (zod, joi, pydantic, marshmallow). Use parameterised queries or an ORM, never string-built SQL or Mongo queries from raw input.
- **Output:** never put user content into `innerHTML`, `dangerouslySetInnerHTML` or `[innerHTML]` without sanitising it (DOMPurify).
- **Secrets:** API keys and secrets live only on the server, in environment variables. Nothing secret goes into frontend code, because everything shipped to the browser is public.
- **Errors:** log details on the server; send the user a short generic message with no stack traces.
- **Dependencies:** run `npm audit` or `pip-audit` before shipping.
