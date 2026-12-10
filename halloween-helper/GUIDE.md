# Torn Halloween Helper: installation guide

Track earned treats, pin a basket upgrade, and keep your own Halloween target list. Have your own **Full Access Torn API key** ready for treat receipts. TornPDA’s account key isn’t used automatically.

## Desktop: Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/) if you don’t already have it.
2. Open the [userscript install link](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/halloween-helper/torn-halloween-helper.user.js) and select **Install** when prompted. If you see plain text, copy the full script into **Tampermonkey → Dashboard → Add a new script**, replacing the sample code, then save.
3. Make sure the script is enabled and reload Torn.

## Mobile: TornPDA

1. Open the [script source](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/halloween-helper/torn-halloween-helper.user.js) and copy the entire script.
2. In TornPDA, open **Settings → Advanced browser settings**. Turn on **Enable custom user scripts**, then open **Manage scripts**.
3. Tap **+**, paste the script, set **Injection time** to **End**, and save and enable it. Reload Torn in the app.

## Set up the helper

1. Open the floating pumpkin in Torn, then **Settings**.
2. Enter your key and select **Save key** to start syncing receipts.
3. Set your personal event start time in **Your Halloween event start time (24-hour Torn time / UTC)**. Use the time Torn shows for your slot, not your local time.

The floating pumpkin and sidebar counter are seasonal: they appear from October 23 until November 3 at the configured Torn time. You can still add or remove targets from player profiles outside that window.

## Use the helper

- **Receipts:** The total is treats earned in the current UTC year, not the balance you can spend. The ledger starts fresh on January 1 Torn time. If a first import shows partial history, select **Sync receipts** again to continue.
- **Pinned upgrade:** Open your basket and choose a **Pin** beside an upgrade. The helper tracks progress toward its cost. Check your balance and any other requirements in Torn before buying. The script does not purchase upgrades or exchange treats.
- **Targets:** Use the pumpkin in a player’s **Actions** area to add or remove them from the Halloween list. **Next target** opens the next saved profile. It doesn’t change Torn’s target list or perform attacks.
- **Pause syncing:** Turn off **Live treat counter and automatic sync** in **Settings**. This also hides the sidebar counter and pauses upgrade alerts without deleting your data.

## Update or troubleshoot

- **Updating?** Once version 1.1.3 or newer is installed, use your script manager’s update controls. Replace the existing entry rather than deleting it so your saved list and settings stay in place.
- **Sync or balance missing?** Keep Torn visible and select **Sync receipts**. If the helper asks you to refresh your basket balance, reopen your basket in Torn. After an exchange, it needs a fresh balance.
- **Using TornPDA?** Upgrade alerts appear in the app while it’s open, not as background phone notifications. If you use an older app version, keep just one helper tab open.

Your API key is sent only to Torn’s API. The key, receipts, targets, and settings stay on this device in Tampermonkey’s script storage or TornPDA’s script storage when available. Older TornPDA versions can use Torn’s site storage, which other scripts on Torn can access. **Forget key** removes the saved key and keeps your receipts and targets.
