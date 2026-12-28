# Changelog

Every release is written by hand. The full notes for each release are in
[`.github/release-notes/`](.github/release-notes/) and on the
[releases page](https://github.com/junkerderprovinz/pommelporter/releases).

## 1.3.5 - 2026-12-28

**TL;DR:** The updater is stricter about its log file, and the last page keeps its buttons free. Nothing to do for you.

## 🧩 Adopting apps

- **Moving up:** `go get github.com/junkerderprovinz/pommelporter@v1.3.5`. Your code stays as it is.

## 🎨 Design

- **The window follows GlimStone 5.4.5.** The info mark is a small filled square, and the drive buttons in the folder chooser are as wide as their letters.

## ⚡ Improved

- **Fresh building blocks.** Wails 3.2.0.

## 🐛 Fixed

- **The last page keeps its buttons free.** When a driver and a download both failed, the two notes covered Close and part of Start.
- **The update log has to be a real file.** If a link sits in its place and can't be removed, the updater stops and says so.

## 1.3.4 - 2026-12-22

Some programs just won't leave the party. The installer now waits by the door for a few seconds instead of storming off.

## 🎨 Design

- **The installer has pictures of its own.** A computer with a green seal stands on the last page of an install, a window drops into the bin after an uninstall, and an empty folder shows its picture in the folder chooser. They come together in layers, in GlimStone's house style.
- **The logo stands free**, without the tile behind it.
- **The window follows GlimStone 5.3.1.**

## 🐛 Fixed

- **An update waits for a program file that is still in use.** A virus scanner or a program just ending can hold the file for a moment, and the update stopped with an error right away. It tries again for up to five seconds.

## 1.3.3 - 2026-12-15

A choice can run with the installer's administrator rights, explain itself in an info bubble and say on the last page when it failed.

## 🧩 Adopting apps

- **A choice that sets up a driver, or anything else only an administrator may do, takes `Admin: true`.** Give it a `Hint` for what it does and why, and `Failed` for what the app cannot do without it and where to get it, in the languages the app speaks.

## ✨ Added

- **A choice can run as administrator.** With `Admin: true`, its `Do` and `Undo` run with the installer's administrator rights instead of as the person signed in. That also makes it work in a silent install on a machine where nobody is signed in.
- **A choice can explain itself.** `Hint` puts an info bubble beside its label, by language code.
- **A choice that fails says so.** The install carries on, and the last page shows the app's own words from `Failed`, or names the choice when it has none, with the error under Details. A silent install reports it on stderr.

## 🎨 Design

- **The options are checkboxes.** The start menu entry, the desktop shortcut and the app's own choices have a GlimStone checkbox at the right edge instead of a switch, and the rows stand closer together. The choice on the uninstall page is a checkbox too.
- **The window follows GlimStone 5.2.0.** The installer looks just as before.

## 🌐 Translations

- **The sentence for a failed choice** is in all 42 languages.

## 1.3.2 - 2026-12-10

## ✨ Added

- **A choice can start ticked.** An app sets `Default` on one of its own choices, such as starting the app when the person signs in. A first install then shows it ticked, and `/S` carries it out too. An update leaves it unticked, since the person may have switched it off inside the app, and an unticked choice changes nothing.

## 1.3.1 - 2026-12-05

## 🎨 Design

- **The window follows GlimStone 5.0.5.** The installer looks just as before.

## 1.3.0 - 2026-12-02

The window takes GlimStone 5's stone look, the installed program can fetch what belongs next to it, and an uninstall takes that along.

## ✨ Added

- **The installed program can fetch a component itself.** Files that belong next to the program, such as helper programs from the app's own release, are fetched by running the freshly installed program with the component's arguments, without a window. The row shows how far it has come and what it is doing, from the lines the program prints. A program that fails, cannot start or is still at work after 15 minutes leaves its component for the first start like a failed download, and Skip ends it.
- **An uninstall takes what the program added to its folder.** An app lists the files and folders its program creates there in `Removes`, and an uninstall removes them with the rest, so on Windows the install folder goes too. A path outside the install folder is refused.

## 🎨 Design

- **The window follows GlimStone 5.0.4.** Its surfaces are stone with a faint share of the app's colour, cards and fields have no frame, and the words are set in IBM Plex Sans. The app's tile stands on the same stone. Every button takes the same soft shade of the app's colour under the pointer and keeps its words easy to read on it, and a button that can't be pressed keeps its greyed look under the pointer and in a Windows contrast theme.
- **A folder the installer can't use turns its field red.** The field shakes once, and the reason stands under it.
- **The folder picker stays open when you click beside it,** so a folder name you are typing isn't lost to a stray click. Cancel and Escape still close it.
- The progress bar carries a sheen while the installer works, and the step under way shows GlimStone's busy ring, in a Windows contrast theme too.
- The README's donation buttons stay centred when their row wraps, and its section titles are set in the house typeface.

## 🐛 Fixed

- **The folder picker lights up like the rest of the window.** Its folder rows and drive buttons take the same shade of the app's colour under the pointer as every button. In a Windows contrast theme the drive buttons have an edge and the chosen one stands out.
- **A folder with spaces after /D= installs where it should.** Deployment tools pass the folder after `/D=` without quotes, the way NSIS reads it, and the installer cut it at the first space, so `/D=C:\Program Files\App` installed into `C:\Program`.
- **Arabic button labels keep their whole letters.** The parts of a letter that reach below the line were cut off, so the two dots under ي went missing and Next read as التالى. Website, Next and Use this folder show their full words, and the buttons keep their size.
- **A silent uninstall ends a copy it cannot reach.** When a deployment tool uninstalled as the system account, or someone ran the uninstaller over SSH, it couldn't see the app's window in the user's session, so the app and the programs it started kept running with their files open. The uninstaller ends them. A copy in its own session is still asked to quit first.

## 🔧 Under the hood

- **The example installer has a component its program fetches itself,** and the mock shows one with `?run=1`. The roundtrip in CI checks that an uninstall removes what the component put in the install folder.

## 1.2.0 - 2026-11-12

## ✨ Added

- **An install can fetch what the app needs.** An app names its components, such as a runtime or a set of codecs too large for the installer, and the window downloads them as the last step. Each one gets its own row, and the bar fills by the bytes that arrive. A component is one file checked against its SHA-256 or the app's own check, or a fetch function of the app's own for anything that needs unpacking. One that is already there is left alone, so an update neither downloads it again nor replaces a newer copy.
- **A failed download does not fail the install.** Its row says it comes on first start, and the app fetches it itself then. The last page names it and says why in plain words, such as no connection or a checksum that does not match, with the error itself under Details. Skip stops a slow download and leaves the rest for later the same way. A silent install fetches nothing.
- **An app can offer its own choices.** They show as unticked toggles on the options page. After the install the program runs once for each ticked choice, as the person signed in. Before an uninstall it runs again with each choice's undo arguments, so nothing it changed outside its folder stays behind.
- **An app can say what an uninstall leaves.** The uninstall page and the last page show the app's own line and sentence in each language. Without them the window says that your settings and data stay.

## 🎨 Design

- **The window follows GlimStone 4.3.7.** Install, Try again, Create and Use this folder wear GlimStone's glyphs, and the grey buttons and the drive buttons in the folder picker take on a touch of the app's colour when the pointer or the keyboard reaches them. Minimise and Close look and behave like GlimStone's title bar buttons and show their name in a bubble, and the progress bar only glides when your system allows motion. Buttons with a glyph are a little wider, an off switch is easier to see in light mode, and where white reads poorly on the app's colour, such as a bright blue, the accent buttons carry near-black words.
- **The pommel has an open centre and wears gold and silver,** in the window icon, the README banner and the screenshots.
- **The app's logo shows once.** The uninstall page and the last page show the app tile and no second, smaller logo under it.

## 🐛 Fixed

- **Uninstalling on Windows leaves nothing behind.** The uninstaller hands the work to a copy of itself in the temp folder and waits for it, so the install folder is gone right away. A new install into the same folder keeps its uninstaller, even before the next restart.
- **The window wears the app's icon on Linux.** GNOME shows it under the app's icon instead of a gear, during the install and up to the last page of an uninstall.

## 🌐 Translations

- **The new step, Skip and the note on the last page** speak all 42 languages.
- **The Uninstall action in the app's menu entry** is named in the window's languages.
- **The uninstall pages speak of settings and data** in all 42 languages, rather than of downloads and accounts.

## 🔧 Under the hood

- **Wails 3.1.0** draws the window, and the example installer is built with Go 1.27.4.
- **A test checks the update folder:** users can change the settings in it and nothing else.
- **The docs name no app.** The README, the package docs, the mock and the tests use PommelExample, the stand-in app of `example/`.
- **The language stats show Go first.** The translation tables and the copy of GlimStone stay out of GitHub's count.

## 1.1.0 - 2026-10-31

## 🎨 Design

- **The window follows GlimStone 3.8.0.** Install, Try again, Create and Use this folder wear GlimStone's glyphs. Minimise and Close look and behave like GlimStone's title bar buttons and show their name in a bubble. The progress bar only glides when your system allows motion.
- **The logo has new colours.** The pommel wears gold and silver, in the window icon, the README banner and the screenshots.
- **The app's logo shows once.** The uninstall page and the last page show the app tile and no second, smaller logo under it.
- **More room under the app tile.** The progress bar and the uninstall page sit in the middle of the window like the other pages, and a failed install leaves space between the tile, the error and the buttons.

## 🐛 Fixed

- **Uninstalling keeps what the app's window remembers.** On Windows the uninstaller deleted `%APPDATA%\<program>.exe`, where the app's window keeps the language and look you picked in it. A test build runs a program of the same name, so uninstalling just the test build wiped the real app's settings there too. The folder now stays. A switch on the uninstall page, off by default, deletes it as well.
- **The folder picker no longer dims the desktop.** On Windows its dark backdrop covered the clear edge around the installer and showed as a dark frame on the desktop. It stays on the card now.

## 1.0.0 - 2026-10-21

## ✨ Added

- **One installer for any app.** An app fills in its name, logo and program file and gets an installer for Windows and Linux with a window in the GlimStone look.
- **Windows.** Installs for everyone under Program Files or a folder you pick, with Start menu entry, desktop shortcut, an entry under Apps and a daily update task. The installer gives the folder the rights Program Files has and checks every folder above it. Where ordinary users could swap the folder, the task runs as the person who installed instead of as SYSTEM.
- **Linux.** Installs for the current user under `~/.local/share`, with a menu entry and icon, an optional desktop icon and an uninstall action in the menu entry.
- **Updates and earlier installs.** A copy that is still running is asked to quit first. Installations left by the app's earlier installer are taken over or removed, and an autostart entry moves to the new copy.
- **Silent use.** `/S` installs without a window, `/D=<folder>` picks the folder, and the uninstaller in the Apps entry accepts `/S` too.
- **macOS disk images.** `cmd/dmgbackground` draws the window background of a DMG from the app's logo, and `scripts/make-dmg.sh` builds the image around it.

## 🌐 Translations

- **The window speaks 42 languages**, picked from the system's language.
