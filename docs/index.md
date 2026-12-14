# Create and Use a Private App

A **Private App** lets you connect your own website or tool to a Moka merchant account through the Moka API. This guide covers the full flow, from registering the app to calling an endpoint.

## Flow at a glance

1. Log in to the Moka Developer Platform and [create the app](/create-app). You get a **Client ID** (Application ID) and **Client Secret**.
2. [Find the App ID](/app-id) of the app on the Apps Dashboard.
3. [Grant permission](/authorize) from the merchant's Back Office. Moka redirects you with a `?code=` value.
4. [Exchange the code](/token) for an access token at `POST /oauth/token`.
5. [Call the API](/call-api) with `Authorization: Bearer <access_token>`.

## Prerequisites

- A Moka Back Office account (the same email and password work on the Developer Platform).
- A **Redirect URL** you control, or any URL that can show you the `code` query parameter.
- [Postman](https://www.postman.com/) or another HTTP client.

::: tip
Based on a screen recording and the "How to Create and Use Private App" slide deck from GoTo Financial. The recording has no narration, so details come from on-screen content only.
:::
