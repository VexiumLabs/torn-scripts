# Torn RR Odds: installation guide

Read the shot odds Torn displays during an in-game Russian Roulette round. No Torn API key or extra compatibility script is needed.

## Desktop: Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/) if you don’t already have it.
2. Open the [userscript install link](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/rr-odds/torn-rr-odds.user.js) and select **Install** when prompted. If you see plain text, copy the full script into **Tampermonkey → Dashboard → Add a new script**, replacing the sample code, then save.
3. Make sure the script is enabled and reload Torn.

## Mobile: TornPDA

1. Open the [script source](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/rr-odds/torn-rr-odds.user.js) and copy the entire script.
2. In TornPDA, open **Settings → Advanced browser settings**. Turn on **Enable custom user scripts**, then open **Manage scripts**.
3. Tap **+**, paste the script, set **Injection time** to **End**, and save and enable it. Reload Torn in the app.

## Use it

Open [Torn’s Russian Roulette page](https://www.torn.com/page.php?sid=russianRoulette). During a round, look under the game area. On your turn, the panel shows remaining chambers and the hit and safe percentages for the options Torn makes available. For example, with four chambers remaining, the single-shot hit risk is 25%. The percentages describe the shots shown, not the chance of winning the match.

The script only displays information. It never joins a game, places a bet, or presses any game controls. It makes no network requests and stores no settings.

## Update or troubleshoot

- **Updating?** Use your script manager’s update controls. If no update appears, replace the existing copy with the full script and reload Torn. Keep one copy enabled.
- **Waiting for your next shot odds?** That’s normal between turns or when Torn isn’t showing a prompt the script can read. Keep the round visible and wait for your turn.
- **No panel during a round?** Check that the script is enabled and reload the Russian Roulette page. In TornPDA, confirm that injection is set to **End**.
