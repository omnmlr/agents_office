# Known gaps

## Not tested

- **Speed on more than one graphics card.** Measured on one, a laptop's Radeon 860M at 1920×1080 in Chrome: the graphics card needs about 20 ms for a picture at full quality. The office's own code takes about 1 ms. The first opening takes 3.4 to 4.6 s. Run `node tools/gpu.mjs` on yours.
- **The coffee robot on a real graphics card.** It adds about 12 draw calls and at most 90,000 triangles to a view that has about 1.1 million. How smooth that is has to be seen on yours.
- **Roles with a real session.** The hook was run with recorded messages and a real `roles.json`, not from a signed-in Claude Code or Codex.
- **A feed from real robots.** Only the simulated one exists. The format is in `docs/ROBOTS.md`.
- **A real subscription login.** Claude Code 2.1.358 and Codex 0.180.0 were run for real, with stand-in model servers. Hooks don't depend on how you sign in.
- **The Antigravity CLI itself.** It couldn't be downloaded where this was made. The hook follows its documentation and the changelog up to 1.6.4, and was run with messages written from them. The Antigravity desktop app wasn't tried at all.
- **OpenCode, Gemini CLI, Copilot CLI and Qwen Code with a real login.** OpenCode 1.19.6, Gemini CLI 0.74.1, Copilot CLI 1.0.129 and Qwen Code 0.34.0 were run for real, with a stand-in model, on Linux only. Copilot asked no permission question in those runs, so its waving follows its documentation.
- **New task on Windows.** There the text is typed once the session shows up, instead of given at the start. This was never run. It needs a connected tool.
- **The phone page on a real phone.** It ran in Chromium with a phone's size, on one computer. Safari and Android's warning about the certificate weren't seen. A firewall can block it.
- **The icon near the clock.** On Linux it was tried with a stand-in for the desktop, not on a real panel. On Windows and macOS only the build checks that it starts. Desktops without `gjs` have none.
- **Starting with the computer.** The entries were written and taken out again. Nobody has signed in with one yet.
- **Speaking.** The browser's part was replaced by a stand-in. No real voice was heard.
- **The board with real tools.** Copies and merges ran with the real git, and the sessions were made up. Starting a real tool is the same code as New task. A whole night wasn't tried.
- **Tasks, messages and conversations** were tried with the real Claude Code, Codex, OpenCode, Gemini CLI, Copilot CLI and Qwen Code on Linux, with stand-in models. Antigravity's conversations can't be read, and it can't be given a first task.
- **The next plugin format of OpenCode.** Its documentation describes a version 2. The plugin here is for the format that 1.19.6 uses.
- **How Claude takes a message from the page.** Claude Code 2.1.358 was run for real, with a stand-in model: allowing, refusing with a note, answering a question and waking a session all worked. How the real Claude reacts to a message marked as a hook's notice wasn't seen.
- **Walking on a real graphics card.** Movement and camera were checked in pictures and with simulated time, not by feel.
- **DeepSeek itself.** The settings come from its documentation, and the example ran against a stand-in server.
- **Plan limits from a real subscription.** The status line ran in the real Claude Code, but the limits themselves came from the example in its documentation, because they need a subscription login. The token counts were compared with the real tool: 10 requests made, 10 counted, 2 of them for a helper.
- **API costs over days.** LiteLLM 1.115.1 ran for real with a database and invented answers: totals, keys and one block matched its own records exactly. Several days in a row weren't tried.
- **Answering in Remote Control with the real Claude app.** Claude Code 2.1.358 was run for real in the same mode, with a stand-in model and a small program in the app's place. The question showed in both places, the first answer counted, and a message woke the session.
- **Another computer over a real network.** The keys and the sessions were tested on one computer, without the SSH tunnel.
- **A message on a real phone.** It was sent to a stand-in for ntfy.
- **Codex limits on a signed-in account.** Codex 0.180.0 answered that no one was signed in. The numbers follow the format that Codex describes itself.
- **Windows and macOS.** The server and hook have nothing specific to Linux, but they only ran there. On Windows, file permissions don't protect the token.
- **Safari and Firefox.** Only Chromium was used.
- **How the music and sounds feel.** They were made and measured (level, no clipping) on a computer without speakers. If something sounds off, the tunes are in `TUNES` in `site/js/fun/sound.js`.
- **Table tennis with a real hand.** It was played by a program and by key presses. The width of the bat's reach is the `0.155` in `site/js/fun/tennis.js`.

## Simulated

- The demo: every person, task, message and number. Its terminals know a few commands and run nothing. Plugins, a phone and other computers can't be connected in it.
- Off duty: everything. These people don't stand for sessions.
- Both robots: where they are, batteries, jobs, faults, orders and the battery history on the monitors.
- Code and charts on desk monitors, the whiteboard and the pictures, also in the live office.

## The app

- The installers aren't signed, so Windows and macOS warn the first time. Signing needs a paid certificate for each.
- It doesn't install a new version itself. It tells you when there is one and gives you the file. The words for Windows, macOS and the AppImage weren't tried on those systems.
- The graphics card's load shows for AMD on Linux, NVIDIA on Linux and Windows, and Macs. Others leave it out. NVIDIA and Mac were only tried with made-up answers.
- LiteLLM can't be set up in the app: it needs `LITELLM_BASE_URL` and `LITELLM_API_KEY` in the environment the office starts from.
- On macOS, moving the app to the bin leaves its entries in the tools' settings. Click **Disconnect** first. The Windows and `.deb` versions take them out themselves.
- The window is drawn by the Chrome, Edge or Brave that is there, with a profile of its own. On Linux the dock shows it as the office only with Chrome; with another browser it has that browser's icon. Chromium from Snap uses your own profile. On Windows and macOS it has the browser's icon.
- The first time after 1.13, the office's own window starts with the usual choices, because its browser profile is new. To take yours along: open the office's address in your browser, **Save my choices**, and **Load choices** in the window. Whether Chrome can still get what it needs to understand speech on this computer in that window wasn't tried.
- The radio can't play HLS (`.m3u8`), which many stations use, and doesn't show the name of the song. Very old Shoutcast servers don't work either.
- Without Chrome, Edge or Brave the office opens as a normal browser tab, and **Quit the office** can't close that tab.
- The build tries each app on GitHub's computers, without a graphics card and without a person. Nobody has clicked through the Windows and macOS installers yet.

## Limits

- Alerts in the browser need an open tab. Messages to your phone don't. A browser that puts unused tabs to sleep stops them, and on many phones they don't work.
- Costs are collected only while the office program runs. LiteLLM's daily totals fill the days in between, but not the hours.
- Tasks start only while the office program runs and the computer is awake. The office doesn't keep it awake.
- "Done" on the board means that the tool finished its turn, not that the result is right.
- A limit can hold back tasks only when the tool reports it. For the others, the time you set is the only end.
- A copy begins at the last commit, without files that git ignores, such as installed packages or `.env`.
- A replay shows at most about 120 moments, so something very short can be missing. In the demo, the replay and the brief are made up.
- Presenting hides what comes from sessions. It can't hide an office name or pictures you added yourself.
- Claude Code sessions started through Remote Control on this computer show up like any other, because they run the same hooks. With `connect --control` you can answer them on the page too, on Linux and macOS. On Windows the office can't tell them from a program, so it leaves them alone. Sessions that run in the cloud are not seen, since no hook runs here.
- "May be stuck" goes by the kind of step, such as running npm, because the office doesn't see the whole command. Four failing test runs with edits in between look the same.
- Pull requests come from GitHub only.
- Work is counted only while the office program runs, for one person. There's no team view.
- Work with real sessions over days wasn't tested. The counting was checked with made-up events and a restart.
- The browser's own alert window wasn't seen: the test replaces it with a stand-in.
- LiteLLM calls the usage address a beta that will change. If it does, `fromLiteLLM()` is the place to adapt.
- Someone signed in to Claude who pays per token looks the same as a subscription without limits, so they are listed as "plan not confirmed".
- Claude Code doesn't always report a permission question at once. When its own check decides by itself, there is no question to show.
- If a session is killed, no goodbye arrives. The person shows "No news" after 10 minutes and leaves about an hour later.
- A question answered with "no" clears when the session goes on, not at the click.
- Answering from the page works for Claude Code and OpenCode when you switch it on. The others are watched; you can answer them in the office's terminal if they run there.
- A session that was open before `connect --control` needs a restart. A session can take a message only when its turn is over.
- Cursor's CLI, Kilo, Cline, Goose, Amp, Crush and Aider aren't connected. Cursor's has hooks, but needs a login to try. All of them run in the office's terminal, without a person.
- Qwen Code says nothing when it turns down a change by itself. The office ends that step when the next one starts.
- Limits and tokens of Gemini CLI, Copilot CLI and Qwen Code aren't shown. OpenCode's tokens are counted only when it names a price.
- On Windows the terminal comes with the installed app only. Started from the folder, the office has none.
- Terminals end when the office ends. They don't survive a restart of the computer.
- Antigravity has no hook for its permission questions, so nobody waves for those. Its people wave only when it asks you something with its question tool. It also doesn't say when a session ends, so its people leave after a long silence.
- Your character can't go through the glass door into the lift, carry things around, or use the fume hood and printer.
- Codex reports fewer things than Claude Code. Helpers and permission questions are supported from its documentation, but weren't seen in a test.
- The 65 characters are ready-made. You can't change clothes, hair or faces, or add a character in the page. Adding one means building it, see the skill `change-people`.
- Choices of characters are kept in one browser. Another browser or computer starts without them.
- Sessions of folders with the same name share their characters, because the page doesn't know the path.
- Off duty, people sit on the front of the sofas. The recordings were made on a chair.
- The coffee robot brings one cup at a time, about a minute from order to desk. It has no hand for the coffee machine's buttons; the machine starts when the cup stands there.
- In a tight spot the robot and a person can come closer than they would in life.
- When someone's desk is taken over by a new session, a cup on it stays until the robot collects it.
- Nobody pets the robot, waters the plants or carries a plate. There's no recording that fits.
- Nobody uses the lobby's bench, coats or parcels, and the lift has only one floor.
- In the lab, people solder and read the instruments. Nobody works in the fume hood, uses the printer or sits on the stools: there's no recording that fits.
- Reflections on tables only show what is in the picture. What's behind the camera or hidden isn't reflected. The floor has a true mirror picture.
- Motion blur follows the camera, not people or the ball.
- Light shafts come from the sun only, not from lamps.
- The new effects (light shafts, reflections, soft shadows, steam) were looked at in pictures, but their speed wasn't measured on a real graphics card.
- Blurred glass over a moving picture costs time on the graphics card. In a hidden Chrome on an AMD laptop the difference was lost in the noise, but everything ran slowly there, so it says little about a real window. On the lowest quality the glass is solid.
- The light maps were computed with a grey ground and stand-in buildings 14 metres below the windows (`light.py`). The street is now 4 metres down with a plaza across it. Running `bake split light denoise room` would let that light bounce onto the ceiling.
- The city stands still: no traffic, and nobody walks on the far side of the street. Its towers cast no shadow on the terrace.
- The light of the ground floor isn't computed like upstairs. It has one even warm light, soft dark spots under furniture, and the sun.
- You can go down and out to the terrace while you walk around, but not into the café or the lounge. Use the Ground floor view for those.
- What the city costs was not measured on many graphics cards. Automatic draws fewer leaves on slow ones, and Surroundings switches it off.

## Next steps for realism

1. Better faces and hair. This is the largest gap up close, and it needs other characters, not more shading.
2. Turning on the spot and small shifts of weight when standing.
3. Recorded typing instead of calculated hands.
4. Scanned furniture for the desks and kitchen.
5. A computer with a graphics card for the light: 64 samples or more at 4096 pixels.
