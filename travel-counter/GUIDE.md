# Torn Travel Counter: installation guide

See your lifetime destination visits on Torn’s Travel Agency page. Have your own **Limited-access Torn API key** ready. A Public key won’t return these stats.

## Desktop: Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/) if you don’t already have it.
2. Open the [userscript install link](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/travel-counter/torn-travel-counter.user.js) and select **Install** when prompted. If you see plain text, copy the full script into **Tampermonkey → Dashboard → Add a new script**, replacing the sample code, then save.
3. Make sure the script is enabled and reload Torn.

## Mobile: TornPDA

1. Open the [script source](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/travel-counter/torn-travel-counter.user.js) and copy the entire script.
2. In TornPDA, open **Settings → Advanced browser settings**. Turn on **Enable custom user scripts**, then open **Manage scripts**.
3. Tap **+**, paste the script, set **Injection time** to **End**, and save and enable it. Reload Torn in the app.

## Set up your key

1. Open the [Travel Agency](https://www.torn.com/page.php?sid=travel).
2. Find **My country visits**, select **API key**, and enter your key.
3. Select **Save** and leave the page open while the counts load. In TornPDA you enter the key here, not in the app’s account settings.

The counts are totals for the key owner, not counts since installation. On narrow screens, the script can show counts next to the countries in Torn’s list. If it can’t match every destination, use the panel list instead.

## Update or troubleshoot

- **Updating?** Replace the code in your existing copy, save, and reload the Travel Agency.
- **Counts are missing or old?** Keep the page visible and give it a minute. A dash means the stat wasn’t returned. If a refresh fails, check the message and the last updated time; the last successful counts may still be visible.
- **Need to remove your key?** Select **API key → Forget key**. This also clears the saved counts.

Your key and cached counts are stored on this device. Tampermonkey uses script storage; TornPDA uses Torn’s site storage, which other scripts on Torn can access. Clearing that site data also removes these saved values. The key goes only to Torn’s API. Desktop and phone settings do not sync.
