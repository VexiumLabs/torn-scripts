# Torn Calendar Local Time: installation guide

See event start and end times in your own time zone on Torn’s Events Calendar. The original Torn times stay visible. No API key or setup in Torn is needed.

## Desktop: Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/) if you don’t already have it.
2. Open the [userscript install link](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/calendar-local-time/torn-calendar-local-time.user.js) and click **Install** when Tampermonkey prompts you. If the link opens as plain text, copy the entire script, open **Tampermonkey → Dashboard → Add a new script**, replace the sample code, and save.
3. Make sure **Torn Calendar Local Time** is enabled in the Tampermonkey dashboard.

## Mobile: TornPDA

1. Open the [script source](https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/calendar-local-time/torn-calendar-local-time.user.js) and copy the entire script.
2. In TornPDA, go to **Settings → Advanced browser settings**. Turn on **Enable custom user scripts**, then open **Manage scripts**.
3. Tap **+** to add a script. Paste the code, set **Injection time** to **End**, then save and enable it.

## Use it

Open or reload [Torn’s Events Calendar](https://www.torn.com/calendar.php) in the browser or app where you installed the script. Hover over an event on desktop or tap it on mobile. Look for **Your local time** directly below Torn’s original start and end times.

For events with staggered starts, open your own event popup. The script converts the times Torn displays there.

## Update or troubleshoot

- **Updating?** Replace the code in your existing copy, save, and reload the calendar. Keep only one copy enabled.
- **No local time?** Make sure the script is enabled, reload the Events Calendar, and open an event. If you use Chrome or Edge, see [Tampermonkey’s instructions for allowing userscripts](https://www.tampermonkey.net/faq.php?locale=en&q=Q209). The script leaves unfamiliar time formats unchanged; it expects a range such as `15:45:00 – 16/03/26 until 15:45:00 – 18/03/26`.
- **Wrong local time?** Check your device’s time zone. If the time is still off by an hour around a clock change, update your browser or device. The script uses the time-zone rules supplied by your browser or app.
