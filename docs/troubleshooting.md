# Troubleshooting

| Symptom | Check |
|---|---|
| Can't log in to api.mokapos.com | Use the Back Office credentials. |
| Token request fails | The `code` is single-use and short-lived. Repeat step 3. |
| `redirect_uri` mismatch | It must exactly match the Redirect URL, with `https://`. |
| 401 on API calls | Confirm the header is `Authorization: Bearer <token>` and the token hasn't expired. |
| 403 or missing data | The app lacks the needed scope. Check the Scope tab. |
