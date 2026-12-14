# 5. Call the API

Send the access token as a Bearer token.

```
GET https://api.mokapos.com/v3/outlets/{outlet_id}/reports/get_latest_transactions?per_page=200&since=<unix_timestamp>
Authorization: Bearer <access_token>
```

![Postman GET request with 200 OK](/img/api-call.jpg)

A successful call returns `200 OK` with JSON. Each transaction includes fields such as `subtotal`, `gratuities`, `taxes`, `tendered`, `change`, `transaction_date`, and `collected_by`.

Find outlet IDs in Back Office under **Account Settings → Outlets**, or through the profile/outlets endpoint. Full endpoint reference: <https://api.mokapos.com/docs>.
