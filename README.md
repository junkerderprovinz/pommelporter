<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/pommelporter-banner-dark.png">
    <img src=".github/assets/pommelporter-banner.png" alt="PommelPorter" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/junkerderprovinz/pommelporter/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/pommelporter/ci.yml?branch=main&label=Build&style=for-the-badge&logo=githubactions&logoColor=white" alt="Build" height="36"></a>&nbsp;
  <a href="https://github.com/junkerderprovinz/pommelporter/actions/workflows/style.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/pommelporter/style.yml?branch=main&label=Style&style=for-the-badge&logo=githubactions&logoColor=white" alt="Style" height="36"></a>&nbsp;
  <a href="https://github.com/junkerderprovinz/pommelporter/releases/latest"><img src="https://img.shields.io/github/v/release/junkerderprovinz/pommelporter?style=for-the-badge&logo=github&logoColor=white&label=Release&color=FCC419" alt="Release" height="36"></a>&nbsp;
  <a href="https://go.dev"><img src="https://img.shields.io/badge/Language-Go-00ADD8?style=for-the-badge&logo=go&logoColor=white" alt="Go" height="36"></a>&nbsp;
  <a href="https://react.dev"><img src="https://img.shields.io/badge/Framework-React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" height="36"></a>&nbsp;
  <a href="https://wails.io"><img src="https://img.shields.io/badge/Desktop-Wails-DF0000?style=for-the-badge&logo=wails&logoColor=white" alt="Wails" height="36"></a>&nbsp;
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-AGPL--3.0-blue?style=for-the-badge&logo=gnu&logoColor=white" alt="License: AGPL-3.0" height="36"></a>
</p>

<p align="center">
An installer for <a href="https://wails.io">Wails</a> desktop apps.<br>
It installs an app on Windows and Linux in a window of its own, in the GlimStone look, and uninstalls it again.
</p>

<br>

<p><a id="table-of-contents" href="#table-of-contents"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/sections/table-of-contents-dark.svg"><img src=".github/assets/sections/table-of-contents.svg" alt="Table of Contents" width="100%"></picture></a></p>

1. [Support](#1-support)
2. [What it looks like](#2-what-it-looks-like)
3. [What it does](#3-what-it-does)
4. [Using it in an app](#4-using-it-in-an-app)
5. [Building](#5-building)
6. [How AI is used here](#6-how-ai-is-used-here)

<br>

<p><a id="1-support" href="#1-support"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/sections/1-support-dark.svg"><img src=".github/assets/sections/1-support.svg" alt="1. Support" width="100%"></picture></a></p>

<p align="center">
A one-knight job: I build it, keep it running, work through the issues and add what people ask for, until nothing is missing. It is free, with no accounts, no telemetry, no ads and no paid tier. No asterisk anywhere. Nothing readable ever leaves your own walls. Forged on evenings and weekends, with heart and stubbornness.
</p>

<p align="center">
If it has earned a place on your server or computer, toss a coin to your knight: it helps cover the costs and keeps the project alive. It also makes this knight's heart beat a little faster. Three ways below, whichever suits you.
</p>

<br>

<p align="center">
  <a href="https://buymeacoffee.com/junkerderprovinz"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(-23.082,-20.153,888.064,285.606))" alt="Buy me a coffee" width="168.773" height="54.278"></a>
  <a href="https://www.paypal.com/donate/?hosted_button_id=76FVV52TKXTUS"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(890.818,-20.153,888.064,285.606))" alt="PayPal" width="168.773" height="54.278"></a>
  <a href="https://junkerderprovinz.github.io/junkerderprovinz/"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(1804.718,-20.153,888.064,285.606))" alt="Donate with crypto" width="168.773" height="54.278"></a>
</p>

<br>

<p><a id="2-what-it-looks-like" href="#2-what-it-looks-like"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/sections/2-what-it-looks-like-dark.svg"><img src=".github/assets/sections/2-what-it-looks-like.svg" alt="2. What it looks like" width="100%"></picture></a></p>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/junkerderprovinz/pommelporter/main/.github/assets/screenshots/folder.png"><img src="https://raw.githubusercontent.com/junkerderprovinz/pommelporter/main/.github/assets/screenshots/folder-light.png" alt="PommelPorter&#x27;s folder picker with a button for each drive" width="100%"></picture></p>

### Any folder, on any drive

The folder picker has a button for every drive, so your app can live wherever there is room.

<br>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/junkerderprovinz/pommelporter/main/.github/assets/screenshots/progress.png"><img src="https://raw.githubusercontent.com/junkerderprovinz/pommelporter/main/.github/assets/screenshots/progress-light.png" alt="An installation in progress, step by step" width="100%"></picture></p>

### Every step in plain sight

You see each step as it runs. If one fails, it says why.

<br>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/junkerderprovinz/pommelporter/main/.github/assets/screenshots/uninstall.png"><img src="https://raw.githubusercontent.com/junkerderprovinz/pommelporter/main/.github/assets/screenshots/uninstall-light.png" alt="The uninstall page listing what goes and what stays" width="100%"></picture></p>

### Out again, your data stays

Before anything goes, the uninstaller lists what it removes and what it keeps.

<br>

<p><a id="3-what-it-does" href="#3-what-it-does"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/sections/3-what-it-does-dark.svg"><img src=".github/assets/sections/3-what-it-does.svg" alt="3. What it does" width="100%"></picture></a></p>

**On Windows** it installs for everyone on the computer, under `C:\Program Files\<App>` or a folder you pick. It adds a Start menu entry and a desktop shortcut if you want them, an entry under Apps with its uninstaller, and a scheduled task that keeps the app up to date. A copy that is still running is asked to quit first, and a silent uninstall from another session, such as a deployment tool's, ends a copy it cannot ask. Installations left by the app's earlier installer are taken over or removed.

The update task needs a folder nobody else can change. The installer gives the install folder the same rights as Program Files and checks every folder above it. On a drive where everyone may rename what sits at its top, as on many second drives, the task runs as the person who installed instead of as the system account, so swapping the folder gains nothing.

**On Linux** it installs for the current user under `~/.local/share/<app id>`, without a password, and adds a menu entry with the app's icon, a desktop icon if you want one, and an uninstall action in the menu entry.

**macOS** gets a disk image instead of an installer: `cmd/dmgbackground` draws the window background from the app's logo, and `scripts/make-dmg.sh` builds the image around it.

**Anything else the app needs**, such as a runtime or a set of codecs too large to ship in the installer, comes down as the last step of an install. Each part gets its own row and progress. A part that fails, or that the person skips, does not fail the install: the last page names it, and the app fetches it on its first start.

The window speaks 42 languages, picked from the system's language, and hands that language to the app for its first start.

<br>

<p><a id="4-using-it-in-an-app" href="#4-using-it-in-an-app"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/sections/4-using-it-in-an-app-dark.svg"><img src=".github/assets/sections/4-using-it-in-an-app.svg" alt="4. Using it in an app" width="100%"></picture></a></p>

An app keeps a small main package next to its desktop module, embeds the built program as its payload, and calls `Run`:

```go
//go:embed payload
var payload embed.FS

func main() {
	files, _ := fs.Sub(payload, "payload")
	err := pommelporter.Run(pommelporter.App{
		Name:       "PommelExample",
		ID:         "com.junkerderprovinz.pommelexample",
		Executable: "PommelExample.exe",
		Version:    version,
		Publisher:  "junkerderprovinz",
		Homepage:   "https://github.com/junkerderprovinz/pommelporter",
		Accent:     "#D9A44A",
		Logo:       logo,
		Icon:       icon,
		Payload:    files,
	})
	if err != nil {
		os.Exit(1)
	}
}
```

Components are listed the same way. One is a file at an https URL with its digest, a function of the app's own that downloads, checks and unpacks it and reports its progress, or work the installed program does itself:

```go
Components: []pommelporter.Component{
	{
		ID:     "runtime",
		Name:   map[string]string{"en": "Runtime", "de": "Laufzeitumgebung"},
		Target: filepath.Join(dataDir, "runtime", "runtime.bin"),
		URL:    "https://example.org/runtime-2.4.bin",
		SHA256: "9f2c…",
	},
	{
		ID:     "codecs",
		Name:   map[string]string{"en": "Codecs"},
		Target: filepath.Join(dataDir, "codecs", "codecs.json"),
		Fetch:  fetchCodecs, // func(ctx context.Context, progress func(done, total int64)) error
	},
	{
		ID:   "helpers",
		Name: map[string]string{"en": "Helper programs"},
		Run:  []string{"--fetch-helpers"},
	},
},
```

`Run` is for files that belong in the install folder, which only the program knows how to fill. The installer starts `<install folder>/<Executable> <Run...>` in that folder, with its own rights and without a window. The program fills the row by printing `progress 0.4`, a fraction from 0 to 1, on a line of its own, and puts a short line under it with `status Part 2 of 5`. Anything else on stdout is ignored, and stderr goes to the installer's stderr. A program that cannot start, exits with a code other than 0 or takes longer than 15 minutes leaves its component for the first start, like a failed download. Its Target is optional.

A component whose Target exists is left alone, so the app keeps its own copy current. A silent install fetches none.

What the program puts in its install folder itself, such as the helpers a `Run` component fetches, is listed in `Removes` as paths relative to that folder:

```go
Removes: []string{"helpers"},
```

An uninstall removes these files and folders with the rest of the program, so the install folder goes too once nothing else is in it. An absolute path, or one that climbs out with `..`, is refused.

An app's own ticks on the options page, for things the installed program does itself, go in `Choices`. After an install the program runs once with `Do` for each ticked one, and before an uninstall it runs with `Undo` for all of them. A choice with `Default` starts ticked on a first install, in the window and with `/S`. An update shows it unticked, because the person may have switched it off inside the app, and an unticked choice changes nothing:

```go
Choices: []pommelporter.Choice{{
	ID:      "autostart",
	Label:   map[string]string{"en": "Start PommelExample when I sign in", "de": "PommelExample beim Anmelden starten"},
	Default: true,
	Do:      []string{"--autostart", "on"},
	Undo:    []string{"--autostart", "off"},
}},
```

Something only an administrator may set up, such as a driver, takes `Admin: true`. Its `Do` and `Undo` then run with the installer's administrator rights instead of as the person signed in, which is the only way they work in a silent install on a machine with nobody signed in. `Hint` puts an info bubble beside the label, by language code, for what the choice does and why. A choice that fails leaves the install as it is: the last page says so in the words of `Failed`, or names the choice when it has none, with the error under Details, and a silent install reports it on stderr.

On Windows the installer needs a manifest that asks for administrator rights, linked in as a `.syso`, which a tool such as go-winres writes.

The finished installer takes these switches:

| Switch | What it does |
| --- | --- |
| `/S` or `--silent` | Installs without a window, with the last choices or the defaults |
| `/D=<folder>` | The install folder for a silent install on Windows |
| `--uninstall` | Removes the installed copy; the entry under Apps calls the uninstaller this way |

<br>

<p><a id="5-building" href="#5-building"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/sections/5-building-dark.svg"><img src=".github/assets/sections/5-building.svg" alt="5. Building" width="100%"></picture></a></p>

The window lives in `ui/` (Vite, React, Tailwind) and is built into `ui/dist`, which is committed and embedded:

```sh
cd ui && npm ci && npm run build
go build ./...
go test ./...
```

`example/` is an installer for a stand-in app; CI uses it to install, check and uninstall for real on Windows and Linux.

<br>

<p><a id="6-how-ai-is-used-here" href="#6-how-ai-is-used-here"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/sections/6-how-ai-is-used-here-dark.svg"><img src=".github/assets/sections/6-how-ai-is-used-here.svg" alt="6. How AI is used here" width="100%"></picture></a></p>

One knight builds this, and AI is one of the tools I work with, the same way I work with an editor or a compiler. It helps me write code and documentation and it checks my work, and that saves me a good many evenings. It does not make the decisions, though. I read and understand everything before it ships, and if something here breaks, that is on me and not on the tool.

You do not have to take my word for it. The code is open and every release note is written by hand. The issue tracker shows how problems actually get handled, including the ones I got wrong the first time. If you find something that is not right, open an issue and I will look at it.

<br>

Bugs, ideas or questions? Please [open a GitHub issue](https://github.com/junkerderprovinz/pommelporter/issues).
