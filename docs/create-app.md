# 1. Create the app

## Log in

Go to [api.mokapos.com](https://api.mokapos.com) and sign in with the **email and password you use for Back Office**.

![Developer Platform sign-in](/img/login.jpg)

## Create a new app

On **Apps Dashboard**, click **Create a new app**. The form has three tabs.

### Credentials

![Credentials tab](/img/credentials.jpg)

| Field | Notes |
|---|---|
| App Name * | Any name, e.g. `OES Testing`. |
| Category * | e.g. `Analytics and Reporting`. |
| Redirect URL * | Where Moka sends the user after they allow access. Use `https://`. Example: `https://www.google.com`. |
| Application ID | Generated. This is your `client_id`. |
| Secret | Generated. This is your `client_secret`. Store it securely. |

::: warning
Treat the Secret like a password. Never commit it or share it in screenshots.
:::

### Scope

Select the API permissions the app needs. *Profil Merchant* is always on.

![Scope tab](/img/scope.jpg)

| Scope | Covers |
|---|---|
| Profil Merchant | Public profile, business, and outlet list |
| Laporan Merchant | All sales reports (summary, gross profit, product sales) |
| Pelanggan Merchant | Customer name, phone, email, birth date |
| Library Merchant | Items, categories, discounts, favorites, fees, modifiers, taxes |
| Transaksi Merchant | Transaction details: sales, payment method, discounts, invoices |
| Tipe Penjualan | Create or edit sales-type prices per item |
| Akses Pembayaran | Create, cancel, read, update advanced orders to Moka apps |
| Pesanan Ke Aplikasi Moka | Forward checkout/payment data to Moka apps |

### App Information

Fill in the required fields (marked `*`): short description, long description, website, and email. Phone number and pricing are optional.

![App information tab](/img/app-info.jpg)

Save the app when done.
