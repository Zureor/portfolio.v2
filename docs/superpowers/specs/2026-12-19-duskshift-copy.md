# Why I built DuskShift

## The problem

I work on a laptop, and my day runs on heavy tools: Docker, IDEs, browsers full of tabs.
Every megabyte of RAM those tools don't get, I notice.

I also like my desktop to follow the light outside: bright during the day, dark at night.
On Windows that turned out to be surprisingly hard to do well.

- **The theme** (light or dark) needs one tool, or a trip into Settings twice a day.
- **The wallpaper** needs another tool. A bright wallpaper behind a dark taskbar looks wrong.
- **Rainmeter skins**, which I use for a clock and widgets on the desktop, had to be changed by hand.

That meant three programs sitting in the tray all day, each using its own share of memory, for what is really one job:
*it's evening now, make everything dark.*

The tools I tried either did only part of this, or felt like utilities from the Windows 7 era,
or used far more memory than a background helper has any business using.

## What DuskShift does

DuskShift is one small tray app that does the whole job at once.
When it's time to switch, it changes the Windows theme, the wallpaper and the Rainmeter layout together.

You choose when that happens:

- **Sun:** at sunrise and sunset for where you are, with an optional offset.
- **Schedule:** at the times you set.
- **Manual:** only when you click the tray icon or press the hotkey.

It is built around one rule: **a background app should cost close to nothing.**

| | |
|---|---|
| Memory while idle | about 0.6 MB |
| CPU between switches | 0% |
| Network | none |
| Admin rights | never |

## How it works

### Two processes, one exe

The part that runs all day and the part you look at are kept apart.

- **The tray** is a plain Win32 program: a hidden window, a tray icon and a few timers.
  It has no UI framework loaded, which is why it can idle at well under 1 MB.
- **The settings panel** is the same `duskshift.exe`, started again with `--settings`.
  It uses [Slint](https://slint.dev/) to draw a Windows 11 style panel.
  It runs only while it's open (around 5 MB), and closing it gives all of that memory back.

The two talk through a handful of Windows messages:
the panel saves `settings.toml` and tells the tray to reload it.

### Waiting without polling

The tray never checks the time in a loop. It works out when the next switch is due, sets a single Windows timer for that moment, and sleeps.

Laptops make that harder: they sleep, wake up hours later, change time zone, or have their clock adjusted.
So the tray also wakes up when Windows reports that the machine resumed, the display came back on, or the clock changed.
Each time, it asks "which theme should be on right now?" and fixes things if needed.
If you closed the lid at 6 PM and opened it at 9 PM, you get dark mode straight away.

Sunrise and sunset times are calculated on your machine from your latitude and longitude.
There is no weather service and no network call.
Detect location uses Windows' own location service once, and you can type the coordinates instead.

### Switching the theme

Windows keeps two values in the registry: one for apps (including File Explorer) and one for the system (taskbar and Start).
DuskShift sets both, then broadcasts the same "colour settings changed" message Windows sends itself,
so open apps and the taskbar repaint at once.
If you change the theme somewhere else, for example in Windows Settings, the tray notices and its icon follows.

### Changing the wallpaper, with a fade

The usual way to set a wallpaper swaps it instantly.
DuskShift uses an older Windows interface (`IActiveDesktop`) and first sends the desktop a little-known message that turns on the same cross-fade the Windows slideshow uses.
The new wallpaper fades in instead of snapping.
If a future Windows update drops that message, the wallpaper simply snaps again; nothing breaks.

### Rainmeter

Rainmeter can save a whole arrangement of skins as a *layout*.
You save one called `DuskLight` and one called `DuskDark` (or pick your own names), and DuskShift tells Rainmeter to load the matching layout on each switch.
For skins that should slide or change colour smoothly instead of jumping, the [README](../README.md#tip-slide-and-recolour-a-rainmeter-skin-with-the-theme) has a skin snippet that follows the theme by itself.

### A native look

The tray menu is drawn by DuskShift itself rather than using the default Windows menu,
so it matches Windows 11: rounded corners, Fluent icons, proper light and dark versions.
The settings panel opens next to the tray like the Windows 11 quick-settings panels, and closes when you click away.

### Keeping your settings safe

Settings live in one plain-text file, `%APPDATA%\DuskShift\settings.toml`.
DuskShift is careful with it:

- Saves are atomic: it writes a new file and swaps it in, so a crash can't leave half a file.
- A file it can't parse is kept as `settings.toml.bak` instead of being thrown away.
- A file that's locked by another program is never overwritten.
- A change from the tray menu re-reads the file and changes only that one setting,
  so it can't undo something you just saved in the settings panel.

## What it deliberately doesn't do

Keeping the app small meant saying no to some things:

- **A transparent taskbar.** On Windows 11 the only way is to load code inside Explorer, as TranslucentTB and Windhawk do.
  That breaks with Windows updates and can crash Explorer, so it doesn't belong in a tool meant to be invisible.
- **Animating other apps' windows.** Skins can animate themselves; DuskShift just tells Rainmeter which layout to load.
- **Accent colours, per-monitor wallpapers, slideshows, auto-update, telemetry.** All possible, none needed for the core job.

## Built with

[Rust](https://www.rust-lang.org/),
[windows-rs](https://github.com/microsoft/windows-rs) for everything Windows,
[Slint](https://slint.dev/) for the settings panel,
[sunrise](https://crates.io/crates/sunrise) for the sun calculations,
and [Inno Setup](https://jrsoftware.org/isinfo.php) for the installer.
