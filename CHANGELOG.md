# Changelog

Every release is written by hand. The full notes for each release are in
[`.github/release-notes/`](.github/release-notes/) and on the
[releases page](https://github.com/junkerderprovinz/pommelporter/releases).

## 1.2.9 - 2026-12-01

## 🎨 Design

- **The window follows GlimStone 5.0.3.** Its surfaces are stone with a faint share of the app's colour, cards and fields have no frame, and the words are set in IBM Plex Sans. The app's tile stands on the same stone.
- **A folder the installer can't use turns its field red.** The field shakes once, and the reason stands under it.
- The progress bar carries a sheen while the installer works, and the step under way shows GlimStone's busy ring.

## 🐛 Fixed

- **The folder picker shows the chosen drive in a Windows contrast theme.** Its drive buttons had no edge there, so the chosen one looked like the others.

## 1.2.8 - 2026-11-27

## 🎨 Design

- **The window follows GlimStone 4.9.2.** The installer looks just as before.
- The README's donation buttons stay centred when their row wraps, and its section titles are set in the house typeface.

## 1.2.7 - 2026-11-24

## 🎨 Design

- **The window follows GlimStone 4.9.0.** The installer looks just as before.

## 1.2.6 - 2026-11-22

## 🐛 Fixed

- **A silent uninstall ends a copy it cannot reach.** When a deployment tool uninstalled as the system account, or someone ran the uninstaller over SSH, it couldn't see the app's window in the user's session, so the app and the programs it started kept running with their files open. The uninstaller now ends them. A copy in its own session is still asked to quit first.

## 1.2.5 - 2026-11-20

## 🎨 Design

- **The window follows GlimStone 4.8.1.** GlimStone keeps the tails of Arabic letters on button labels itself, so the installer drops the rule it carried for that. The window looks just as before.

## 1.2.4 - 2026-11-20

## 🎨 Design

- **The window follows GlimStone 4.7.0.** The folder picker stays open when you click beside it, so a folder name you are typing isn't lost to a stray click. Cancel and Escape still close it.

## 🐛 Fixed

- **Arabic button labels keep their whole letters.** The parts of a letter that reach below the line were cut off, so the two dots under ي went missing and Next read as التالى. Website, Next and Use this folder show their full words now, and the buttons keep their size.

## 1.2.3 - 2026-11-18

## 🐛 Fixed

- **A folder with spaces after /D= installs where it should.** Deployment tools pass the folder after `/D=` without quotes, the way NSIS reads it, and the installer cut it at the first space, so `/D=C:\Program Files\App` installed into `C:\Program`.

## 1.2.2 - 2026-11-17

## 🎨 Design

- **The window follows GlimStone 4.5.4.** Every button takes the same soft shade of the app's colour under the pointer, and its words stay easy to read on it. Accent text in the light theme is a little deeper, so it reads clearly on every ground, and the ring that shows where the keyboard is stands out on every background.

## 🐛 Fixed

- **The folder picker lights up like the rest of the window.** Its folder rows and drive buttons turned a plain grey under the pointer and now take the same shade of the app's colour as every button.

## 1.2.1 - 2026-11-12

## ✨ Added

- **The installed program can fetch a component itself.** Files that belong next to the program, such as helper programs from the app's own release, are fetched by running the freshly installed program with the component's arguments, without a window. The row shows how far it has come and what it is doing, from the lines the program prints. A program that fails, cannot start or is still at work after 15 minutes leaves its component for the first start like a failed download, and Skip ends it.
- **An uninstall takes what the program added to its folder.** An app lists the files and folders its program creates there in `Removes`, and an uninstall removes them with the rest, so on Windows the install folder goes too. A path outside the install folder is refused.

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
