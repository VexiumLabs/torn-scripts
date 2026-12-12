# Torn Chain Watcher: installation guide

Chain Watcher sends desktop warnings as you approach one minute and 30 seconds left on an active faction chain of at least 10 hits. It uses Torn’s official API and needs a **Public** Torn API key. It runs in desktop Tampermonkey, not TornPDA.

## Install or update

1. Install [Tampermonkey](https://www.tampermonkey.net/) in an up-to-date desktop browser.
2. Open the [Chain Watcher install link](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/chain-watcher/torn-chain-watcher.user.js) and choose **Install** or **Update**. If you added the old script manually, replace it in Tampermonkey rather than installing a second copy.
3. Keep only the current version enabled. Version 2 replaces the old sidebar watcher and bell with commands in the Tampermonkey menu. Reload your open Torn tabs after updating so the old script no longer runs in them.

## Set up alerts

1. Create a **Public** key in [Torn’s API key settings](https://www.torn.com/preferences.php#tab=api). Full Access is not needed.
2. Open [Torn](https://www.torn.com/). In Tampermonkey’s menu, find **Torn Chain Watcher** and choose **Set or change Public API key**. Paste the key into the prompt and confirm it.
3. Choose **Test desktop alert** to check notification delivery, then **Enable alerts**. Approve Tampermonkey’s request to connect to `api.torn.com` if prompted.
4. Keep at least one `www.torn.com` tab open. You can switch to another site or app. Chain warnings are suppressed while a watched Torn tab is in focus.

One Torn tab polls at a time per browser profile, about every 10 seconds during an active chain and every 45 seconds while idle. Background tabs can be delayed or suspended, so warnings aren’t guaranteed at the exact thresholds. If the first usable reading is already at 30 seconds or less, the script sends only the urgent warning. It does not alert during cooldown or estimate from an old response.

## Troubleshooting

- **No Chain Watcher menu?** Confirm the current version is enabled, Tampermonkey can run on `www.torn.com`, and you’ve reloaded Torn.
- **No desktop notification?** Try **Test desktop alert**. Allow notifications for your browser in your operating system settings and check Do Not Disturb.
- **Not watching?** Use **Watcher status**. If Torn rejected your key, replace it with a valid Public key and select **Enable alerts** again. If Torn’s API is unavailable or rate-limited, the script backs off automatically.
- **Want to stop?** Choose **Disable alerts** to pause all Torn tabs, or **Forget key and stop** to remove the key as well.

## API and privacy

| Data storage | Sharing | Purpose | Key storage and sharing | Key access |
| --- | --- | --- | --- | --- |
| Settings and last warning marker saved only on this browser in Tampermonkey. | No chain data sent to the developer or a third party. | Warn about the key owner’s faction chain and prevent repeat alerts. | Stored locally in Tampermonkey. Sent only to Torn’s official `/v2/faction/chain` endpoint. | Public |

Chain Watcher doesn’t read the sidebar or upload your chain data. Desktop notifications may be visible on your lock screen.
