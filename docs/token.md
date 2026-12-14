# 4. Get an access token

Send a `POST` request (for example in Postman) to:

```
POST https://api.mokapos.com/oauth/token
```

Body (JSON):

```json
{
  "client_id": "<Application ID from step 1>",
  "client_secret": "<Secret from step 1>",
  "code": "<code from step 3>",
  "grant_type": "authorization_code",
  "redirect_uri": "https://www.google.com"
}
```

::: warning
`redirect_uri` must match the Redirect URL from step 1, **including `https://`**.
:::

![Token request](/img/oauth-token.jpg)

## Response

```json
{
  "access_token": "…",
  "token_type": "bearer",
  "expires_in": 15552000,
  "refresh_token": "…",
  "scope": "profile report customer library transaction sales_type checkout checkout_api",
  "created_at": 1727077321
}
```

- `expires_in` is in seconds (15,552,000 s ≈ 180 days).
- Keep the `refresh_token` to get a new access token later. In the recording the body is edited to use `grant_type` with the refresh token, but the exact fields are not legible. Check the [official API docs](https://api.mokapos.com/docs).
