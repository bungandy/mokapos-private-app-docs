# 3. Grant permission

The merchant must approve your app from Back Office.

1. Log in to Back Office (`backoffice.mokapos.com`).

   ![Back Office sign-in](/img/backoffice.jpg)

2. In the same browser, open this URL, replacing `{app_id_anda}` with your App ID:

   ```
   https://backoffice.mokapos.com/apps/{app_id_anda}/learn-more
   ```

   Example: `https://backoffice.mokapos.com/apps/207/learn-more`

3. Click **Get Started**, then **Allow**.

   ![Get Started and redirect](/img/authorize.jpg)

4. Moka redirects to your Redirect URL with `?code=` appended:

   ```
   https://google.com?code=6655ef1f5cd5db41ee94a3b77c30e5b43ade5b0365c6f017b9452bbec547a0af
   ```

Copy the `code` value. You use it in the next step.
