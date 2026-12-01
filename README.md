# Word Count

Shows the words, characters and estimated reading time of the open note in atomd. Requires atomd 1.1.0 or later.

Install through Settings → Plugins → Browse community plugins, then enable Word Count and open the sidebar with ⌘J. Counts refresh when you switch notes, press Refresh, or run “Count words in this note”. CJK characters count individually, Latin words use letter and digit groups. Code fences and common Markdown syntax are excluded.

## Permissions and privacy

- `atomd.note.read` reads the current note, including unsaved input, for counting.
- `atomd.ui.*` renders the sidebar and shows the count notification.

All processing stays local. The plugin has no network, filesystem or process permissions and sends no data anywhere. It never modifies notes.

## Development and release

Use NSH 0.7.1. Run `nsh check .` and `nsh build . -o /path/to/vault/.atomd/plugins/word-count`, then copy `manifest.json` into that folder and enable Developer mode.

The tag `1.0.0` releases the signed `plugin.nshpkg` and `manifest.json` through GitHub Actions. See the [official publishing guide](https://dinox.info/guides/atomd-plugins/publish).

MIT licensed. Based on [atomd-sample-plugin](https://github.com/ryzencool/atomd-sample-plugin).
