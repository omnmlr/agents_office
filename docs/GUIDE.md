# Guide

Everything the office can do, one part at a time. New here? Start with the [README](../README.md).

- **Every day:** [What you see](#what-you-see), [The rooms](#the-rooms), [Work from the office](#work-from-the-office), [Terminal](#terminal), [Work](#work), [Usage](#usage)
- **Answering:** [Answer from the page](#answer-from-the-page), [From your phone](#from-your-phone), [Speak instead of typing](#speak-instead-of-typing)
- **Your office:** [Off duty](#off-duty), [Walk around](#walk-around), [People](#people), [Coffee robot](#coffee-robot), [Picture](#picture), [Roles](#roles), [Plugins](#plugins)
- **Setting up:** [Connect your tools](#connect-your-tools), [Your phone, pull requests and other computers](#your-phone-pull-requests-and-other-computers), [Always there](#always-there), [What it can see](#what-it-can-see), [Update](#update), [Stop or remove](#stop-or-remove), [Something isn't right](#something-isnt-right)

## What you see

| In the room | What it means |
|---|---|
| Typing at a desk | Editing files or planning |
| Reading, hand on the mouse | Reading files or web pages |
| Watching the screen | Running a command |
| Leaning back, looking around | Thinking |
| Standing and waving, orange tag | Needs you: a permission or a question |
| Sitting still, "No news" | Nothing heard for 10 minutes (45 during a long step) |
| A dark tag that says it's finished, and the person relaxes with the others | The session is open and waiting for your next message |
| A light tag with a first name | Off duty. Not a session |
| A second person near a desk | A helper (subagent) of that session. It hands over its result, then leaves |

Desk monitors display live project status and activity telemetry, the wall Operations Board tracks active sessions with a live event ticker, and the dry-erase whiteboard updates dynamically as work progresses.

## The rooms

Start from the roofless **Overview** cutaway to see the entire floorplan at once, then drag, scroll-zoom, or jump to any space from the bottom dock: **Desks**, **Meeting** room, **Kitchen** (with espresso bar and table tennis), **Lounge** (sofas and Bean Drop arcade), **Board** (live Operations wall, blinking 42U server rack, and world-clock bar), **Lobby** (elevator, RFID door reader, and custom brand wall), **Lab** (electronics workbench, oscilloscope, probe station, and fume hood), **Robots** (live fleet telemetry screen and humanoid coffee robot), and **CCTV** (`CAM-01 · FL-02` overhead floor feed).

### Outside and the ground floor

The office is the upper floor of a building in the city. **Ground floor** shows the café, the front desk and the lounge. **Outside** shows it from the street. The staff and guests there belong to the building: they are never agents, and they aren't in any list. People who are off duty go down for some fresh air, and so can you while you walk around: go to the lift in the lobby. After dark the street lamps and the windows of the city light up.

To save memory and graphics, switch off **Surroundings** in **Settings**, **Picture**. Then there is only the building and the sky: no city, street or terrace is made, and nobody goes out. While it's on, the city is drawn only when you're outside or a window is in the picture, and not in the overview.

## Work from the office

In the office's own window, **New task** at the left starts one: choose a folder, write what to do, and click a tool. Its terminal shows until someone walks in for it, in case it asks something first, such as whether you trust the folder. **Go on with the last session** carries on where one stopped.

Click a person for:

- **Conversation:** what you and it said, and a place to write back. It's read from the tool's own files when you open it, and the office keeps no copy
- **Changes:** what's different in its folder since the last commit. Look at each file, commit the ones you choose, or undo them. What you undo can be brought back
- **Stop:** for a session that runs in the office's terminal

**More ways to start it** in the same form:

- **Put it on the board for later.** **Tasks** at the left shows what's to do, what runs and what's done. Start one there, or let them all run **one after another**, now or tonight, until a time you choose. It starts nothing new when a plan's limit gets close or your budget is used up. What ran is in the brief in the morning
- **In a copy of its own.** Its changes stay apart from yours, on a branch, until you click **Bring into**. The folder needs git and one commit
- **Give the same task to a second one,** each in its own copy, and keep the better result
- **Hand over when it's done,** for example to another tool that looks it over

A task gets no more rights than you gave the tool. When it asks something, it waits for you, at night too. Nothing starts by itself after you restart the office.

You can write to a session started here with any tool but Antigravity. For one started elsewhere, switch on **Answer from this page** below.

## Terminal

Click **Terminal** at the bottom of the page. Choose a folder (click through them, search by name, or type a path), then one of your AI tools or just a shell. You can have up to 12, each on its own tab.

- **Two next to each other:** the button with two halves. It takes the terminal you were in before, or opens a shell in the same folder. Click one to type in it.
- **Find:** the magnifying glass, or Ctrl+Shift+F.
- **Links** open with Ctrl+click (Cmd on a Mac). The line at the bottom shows first where they go.
- **Size:** drag the upper edge, double-click it for the usual height. Ctrl with + and - changes the letters, Ctrl+0 brings them back. Four sets of colours are in **Settings**, **Office**.
- **Next tab:** Alt+Shift with the left or right arrow.
- The dot on a tab says how its session is: blue works, green has finished, orange needs you, red stopped by an error. The line at the bottom says it in words, and **See who does it** goes to the person.
- When a session needs you, click the person and choose their terminal to answer there. This works for every connected tool.
- Closing the terminal or the window ends nothing: it goes on and is there when you open it again. **End** ends it. Quitting the office ends all of them, and asks first if you do it on the page.
- It needs the office's own window, or the link with `#key=`. **Whoever has that link can use your terminals.** What is typed and shown is never written to a file.
- To switch it off: **Settings**, **Set up**.
- Linux and macOS have what it needs. On Windows it comes with the installed app.

## Work

Click **Work** on the left for today, 7 days, this month or last month. **Two weeks** compares each project's last 7 days with the 7 before:

- **Worked** is the time agents worked. It isn't your own time. Two sessions side by side in one project count once.
- **Waited** is how long sessions stood still because they needed an answer from you. Alerts help to bring it down.
- **Requests** is how often you gave them something to do.

Time is counted while the office program runs, and kept for 100 days on this computer. It stores project names and times, never what was said or done. Two folders with the same name count as one project.

## Usage

The bars in the corner show the reported plan limits for **Claude Code**, **Codex** and **Antigravity (`agy`)**. Click them for tokens by model and by session, for 5 hours, today or 7 days. Subscription work and API work are listed apart.

Claude Code limits appear after the first answer in a session on a Claude subscription. After `connect codex`, the office reads Codex limits and daily token totals from `codex app-server` when the account reports them. Antigravity limits are polled automatically via `agy usage --json` when `agy` is installed. Claude Code token counts start from when you connect. If you run [LiteLLM](https://docs.litellm.ai) for your API work, the office can show its numbers too. See [docs/USAGE.md](USAGE.md).

## Answer from the page

Off until you switch it on, and for Claude Code and OpenCode. The others are answered in their terminal:

```bash
node bin/office.mjs connect --control          # Claude Code, if wanted
node bin/office.mjs connect opencode --control # OpenCode, if wanted
node bin/office.mjs start                      # restart the office and your open sessions; prints a second link, ending in #key=…
```

Open that link. When somebody waves, click them: you see the whole command, file change, plan or question, and answer it there. Under it you can write to a session that has finished its turn. The question in the terminal stays open as well, and the first answer counts.

- **Whoever has the link can let your agents run commands.** Don't share it. It changes at every start.
- A message from the page reaches Claude marked as a notice from a hook, not as something you typed. Claude can act on it, but may not take it as your permission. Type important yeses in the terminal.
- It can't type into a session while it works, or allow something for good. Only a session that runs in the office's terminal can be stopped from here.
- Run `connect` for the same tool without `--control` to take it back.

## From your phone

**Settings**, **Set up**, **Answer from my phone**: scan the code, and a small page on your phone shows who needs you. You see the whole question there, answer it, or write to a session that has finished its turn.

- Off until you switch it on, and off again when you quit the office, or after 12 hours. The code works for one phone, once, for 5 minutes.
- Your phone has to be in the same network as the computer. Its browser warns once about the certificate, because the office makes it itself.
- **Whoever has your phone's page can let your agents run commands.** Switch it on only in a network you trust. It can't open terminals, read conversations or change settings.
- If your phone can't reach the computer, its firewall may block port 4318.

## Speak instead of typing

**Settings**, **Office**, **Speak instead of typing** puts a microphone beside the text fields. What you say goes into the field, and you send it yourself. Chrome can do this on your computer once you let it get what it needs. Otherwise your browser sends what you say to its maker, Google or Microsoft, and the switch says so.

## Off duty

People without a session relax. They have a light name tag, and they never count as agents. When a session starts, one of them gets up and goes to a desk.

Click **Off duty** at the bottom of the page to:

- play table tennis against someone, or Bean Drop on the arcade machine
- throw a party, take a photo, change the record, or call the tray robot
- turn on **Follow the fun**, so the camera moves to whatever is going on
- choose who stays: everyone who's free, people only when nobody works, or nobody

### Radio

**Off duty**, **Radio** plays [TheRadio.CC](https://theradio.cc/), a station whose music is all under Creative Commons licences. Choose **Another station** to paste the address of a stream you may listen to (`.mp3`, `.aac` or `.ogg`, not HLS). The record player makes room, and the sound button at the bottom stops both. It plays only in the office's own window.

**Malaysian stations** opens the stations' own pages in your usual browser. None of them was found to allow playing in other programs, so the office doesn't.

The station sees your internet address and that you listen, like any radio on the internet. It learns nothing about your sessions.

### Other things to click

You can also click a person, the table, the arcade machine, the record player or the tray robot. Double-click the floor to call the tray robot there. Sound is off until you turn it on.

## Walk around

Click **Walk** and you're in the office yourself. Click the floor or use W A S D (Shift is faster), and click people, chairs and things, or press E next to them: sit down, get a coffee, solder, play table tennis, talk to people who are off duty. Press V to see through your own eyes. Walk up to a session's person and their panel opens. **Your look** changes who you are. You aren't a session, and never count as one.

## People

There are 65 characters. Ten are in the office at once, and they take turns, so you meet others every day.

- **For a session:** click its person and choose **Change character**. Sessions in that project get it from then on. With two sessions in one project, each keeps its own. It works for helpers too.
- **For the office:** click **People** at the bottom of the page and pick who you like to see. The first one you pick or take away switches from **Anyone** to **My choice**. Uniforms (a chef, pilots, site workers) only turn up if you pick them.

Your choices stay in this browser, and they only change looks.

## Coffee robot

A humanoid robot makes coffee in the kitchen, brings it to people and collects the empty cups. Click a person and choose **Bring coffee**, or click the robot to see its job and battery. People with nothing to do also order by themselves. The **Robots** view shows both robots on the big screen. They are simulated and never touch a session.

To turn it off, open **Off duty** and clear **Coffee service**.

## Picture

Open **Settings**, **Picture** to tune visual quality, atmosphere, and office modes:

- **Quality:** Automatic, Light, Balanced, or Full (`4K` soft shadows, native GTAO, screen-space reflections, volumetric light shafts, motion blur, steam and dust — see [docs/PICTURE.md](PICTURE.md))
- **Weather:** Clear, Overcast, or Rain (animated rain shader on glass + muffled rain audio)
- **Floor style:** Studio HQ, Robotics R&D, or Operations NOC (dark operational screens, cool lighting, and motorized glare-control window blinds)
- **How busy your computer is:** CPU, memory and graphics card, top right. Click it for more, or switch it off in Settings
- **Sidebar:** the button beside its title, or B, folds it away, and the same brings it back. While it's away, a small button at the top left says when somebody needs you.
- **Clock and date:** top right, before how busy the computer is. Click it for the time in other cities. **Settings**, **Office** switches either off. A phone shows its own clock.
- **Office controls:** spatial office sounds (typing, coffee machine, rain, lift), **Match local time** (sunlight and indoor lamps follow your real clock), **Smart director** (auto-frames active agents and alerts), and **Office name** (custom branding on the lobby wall and board)

## Roles

Give your sessions a role by project folder:

```bash
node bin/office.mjs roles     # makes roles.json and says where it is
```

```json
{ "folders": { "~/work/firmware": "embedded", "~/work/boards": "electronics", "~/work/warehouse": "fleet" } }
```

Those three put their own things on the desk and the monitors. Any other words show in the panel. A folder that isn't listed has no role. If the office was open when you updated, start it again. More in [docs/ROBOTS.md](ROBOTS.md).

## Plugins

**Settings**, **Plugins**: small views that other people wrote, or you. A plugin sees the names of your sessions and what they're doing. It can't answer them, read files or go online, and each version needs your yes. How to write one: [docs/PLUGINS.md](PLUGINS.md).

## Connect your tools

**Set up** in the office does this with one click for each tool. As commands:

| You use | What to do |
|---|---|
| **More than one Claude Code account** | Folders such as `~/.claude-work` show under **Set up** by themselves, each with its own **Connect**. Any other: `node bin/office.mjs connect --dir FOLDER --account NAME`. **New task** then has a button for each account |
| **DeepSeek or another service through Claude Code** | Nothing extra. The panel shows the service and model. |
| **Codex** | `node bin/office.mjs connect codex`, then type `/hooks` in Codex and trust the entries that end in `office-hook.mjs` |
| **Antigravity CLI (`agy`)** | `node bin/office.mjs connect agy`, then restart `agy`. Shows live sessions and steps (1.5.30+) plus automatic 5-hour & weekly quota tracking via `agy usage --json`. See [known gaps](KNOWN-GAPS.md) |
| **OpenCode** | `node bin/office.mjs connect opencode`, then restart it. Adds one plugin file |
| **Gemini CLI** | `node bin/office.mjs connect gemini`, then restart it |
| **GitHub Copilot CLI** | `node bin/office.mjs connect copilot`, then restart it. Adds one hooks file |
| **Qwen Code** | `node bin/office.mjs connect qwen`, then restart it |
| **Your own script with an API key** | Use `clients/agent_office.py`. `examples/api_agent.py` is a complete example. |
| **Anything that can run a command** | `node bin/office.mjs send tool.start --name "Backup" --text "Copying files" --kind run` |

Your API keys stay where they are now. The office never asks for one.

`connect` adds entries to the tool's own settings: hooks for activity and, for Claude Code, a status line for limits and an address for token counts. It keeps everything else in that file, passes your own status line through, and saves a copy of the old version next to it. The office never uses your login.

## Your phone, pull requests and other computers

All three are off until you set them up. [docs/SETTINGS.md](SETTINGS.md) says how, and what leaves your computer.

```bash
node bin/office.mjs phone new              # "A session needs you" on your phone, never which one
node bin/office.mjs github owner/name      # pull requests and their checks, on a wall too
node bin/office.mjs computers add laptop   # sessions of another computer in this office
```

## Always there

- **Start with the computer:** **Settings**, **Set up**. The office then starts without a window, so no session is missed.
- **Icon near the clock:** how many sessions need you, a way back to the window, and Quit. It's in the installed apps, and on Linux with GNOME or KDE where `gjs` is installed.

## What it can see

The office gets tool names, file names, website names and the first word of commands. Your messages, code, command arguments and the AI's answers are removed before anything is sent, and it is only sent to this computer. Token counts hold only numbers and model names. Add `--detail` to `connect` if you want your messages and task names to show as well.

With `--control`, open questions and your messages also pass through the office program, because you couldn't judge a command you can't see. They stay in its memory, are written to no file, and are only given to the page with the key.

## Update

The office looks for a new version every 15 minutes and tells you at the left. **Settings**, **About** has the file for your computer and what to do with it. You can switch the look off there.

After installing it, the office has to start again. If something still runs in one of its terminals, it stays open, also when you close its window, and so the old version goes on. The office then says **Restart for version …** at the left. That ends what runs in its terminals, and asks first.

With git, run `git pull`, start the office again and reload the page.

Without git, an update comes as a small package. It checks for files you changed, saves a backup, and can be undone:

```bash
node update.mjs /path/to/agent-office           # looks first, then updates
node update.mjs /path/to/agent-office --undo    # goes back
```

You don't need to run `connect` again.

## Stop or remove

**Settings**, **Set up**, **Quit the office** closes it. If you started it in a terminal, press Ctrl+C there. Your agents carry on as normal.

```bash
node bin/office.mjs disconnect   # takes its entries out of the settings again
node bin/office.mjs status       # what is connected, and who is in the office
```

If you move this folder, run `connect` again. Its own files are in `~/.local/share/agent-office`.

## Something isn't right

- **Nobody comes in:** run `node bin/office.mjs status`. Then restart the session, and send it a message.
- **It moves slowly:** turn on hardware acceleration in the browser settings. The page also lowers its own quality when frames are slow.
- **The port is in use:** `node bin/office.mjs start --port 4400`
