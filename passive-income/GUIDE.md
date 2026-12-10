# Torn Passive Income: installation guide

Estimate recurring Torn income per day, compare your next stock benefit, and subtract a training budget. Have your own **Full Access Torn API key** ready. TornPDA’s account key isn’t picked up automatically.

## Desktop: Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/) if you don’t already have it.
2. Open the [userscript install link](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/passive-income/torn-passive-income.user.js) and select **Install** when prompted. If you see plain text, copy the full script into **Tampermonkey → Dashboard → Add a new script**, replacing the sample code, then save.
3. Make sure the script is enabled and reload Torn.

## Mobile: TornPDA

1. Open the [script source](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/passive-income/torn-passive-income.user.js) and copy the entire script.
2. In TornPDA, open **Settings → Advanced browser settings**. Turn on **Enable custom user scripts**, then open **Manage scripts**.
3. Tap **+**, paste the script, set **Injection time** to **End**, and save and enable it. Reload Torn in the app.

## Set up your income panel

1. Open Torn and select **Income** at the top right.
2. Open **Settings**, enter your key, and choose **Save & refresh**.
3. Keep the page visible while it loads. On desktop, keep the tab in focus. The first refresh can take a minute or longer.

The main view shows daily estimates, not daily payouts. A source with missing data or settings is left out of the subtotal.

## Configure what you use

- **Recurring income:** Bank, stocks, Cayman interest, rentals, and pay use available Torn data. If salary is missing or out of date, enter a **Daily salary override**. If you run a company, enter **Director: other company costs per day**, including stock purchases. Enter zero if there are none.
- **Next stock:** Compare the extra daily benefit or return on the additional cash needed. Add a budget if you want to see what’s affordable. The comparison doesn’t place trades or account for share-price gains.
- **Training budget:** Enter the supplies and refills you use and choose **Save budget** to see the estimate alongside your income.
- **Other income or costs:** In **Settings**, use **+ Add source** to enter recurring amounts or items that aren’t already counted.

## Update or troubleshoot

- **Updating?** Replace your existing copy, reload Torn, and select **Refresh**. The panel should show **Version 1.5.3**. This version fixes missing Lawyer’s Business Card values for LAG.
- **Data is stale or incomplete?** Use **Refresh** and check the missing-source messages. A refresh does not run automatically when you open the panel.
- **Changing your key?** Replacing an existing key clears the saved income data and manual settings, including the training budget. Note your settings before replacing it.

The script sends your key and requests only to Torn’s API. It keeps your key, settings, and income snapshot on this device, including recent pay-log results for automatic salary or employee records in director mode. Tampermonkey uses script storage; TornPDA uses Torn’s site storage, which other scripts on Torn can access. Use **Settings → Forget key & data** to remove the saved key, settings, and income snapshot.
