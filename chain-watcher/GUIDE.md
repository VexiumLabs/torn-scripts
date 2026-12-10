# Torn Chain Watcher: installation guide

Get desktop notifications with one minute and 30 seconds left on an active faction chain of at least 10 hits. No Torn API key is needed. Use desktop Tampermonkey in a browser that supports desktop notifications and Web Locks; TornPDA and mobile notifications aren’t supported.

## Desktop: Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/) if you don’t already have it.
2. Open the [userscript install link](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/chain-watcher/torn-chain-watcher.user.js) and select **Install** when prompted. If you see plain text, copy the full script into **Tampermonkey → Dashboard → Add a new script**, replacing the sample code, then save.
3. Make sure the script is enabled and reload Torn.

## Turn on alerts

1. Open Torn and click the bell beside the sidebar chain button.
2. Select **Test alert** and allow browser notifications for Torn. Once the sample notification appears, choose **Enable alerts**.
3. Keep a Torn tab open and your computer awake. You can close the bell panel without stopping the watcher. Choose **Disable alerts** to stop it.

Only one tab watches at a time on the same Torn address (`www.torn.com` or `torn.com`). Use the same address across tabs. Alerts re-arm after a new hit. An **Estimated** alert uses the last countdown Torn showed; check the chain in Torn before relying on it. Alerts may be delayed if the browser suspends the tab.

## Update or troubleshoot

- To update, replace your existing script, save, and reload Torn.
- **No bell?** Show Torn’s sidebar and check that the faction chain link is visible.
- **No notification?** Allow notifications for Torn in your browser’s site settings, then try **Test alert** again. On Windows, check that your browser can send notifications and that Do Not Disturb is off. If alerts arrive late in background tabs, exclude Torn from your browser’s sleeping tabs or Memory Saver.

The script saves your enabled preference locally and reads the chain from Torn’s sidebar. It makes no API or external requests. Notifications include the chain count and time left and may appear on your lock screen.
