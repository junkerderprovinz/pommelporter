// The folder chooser behind the install folder's Browse button: the path as
// text, the drives as a row to pick from, the folders of the listed one, and
// a way to make a new folder. The text box is the answer; the list only helps
// to fill it.
import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Folder, Installer } from '../bridge';
import { t } from '../i18n';
import { watchButtonRowFit } from '../glimstone/buttonRow';
import { Badge } from '../glimstone/react/Badge';
import { Button } from '../glimstone/react/Button';
import { IconFolder } from './icons';
import { TextField } from './TextField';
import { emptyFolderSvg, Picture } from '../art/pictures';

/** Whether path is root itself or lies below it, on either kind of separator. */
export function underRoot(root: string, path: string): boolean {
  const base = root.replace(/[\\/]+$/, '');
  if (!path.toLowerCase().startsWith(base.toLowerCase())) return false;
  const next = path.charAt(base.length);
  return next === '' || next === '\\' || next === '/';
}

export function FolderChooser({
  installer,
  value,
  suggestedName,
  onPick,
  onClose,
}: {
  installer: Installer;
  value: string;
  /** What a new folder is called until the person types something else. */
  suggestedName: string;
  onPick: (dir: string) => void;
  onClose: () => void;
}) {
  const [text, setText] = useState(value);
  const [query, setQuery] = useState(value);
  const [folder, setFolder] = useState<Folder | null>(null);
  const [error, setError] = useState('');
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState(suggestedName);
  const [nameError, setNameError] = useState('');
  const titleId = useId();

  useEffect(() => {
    let live = true;
    installer
      .listDir(query)
      .then((f) => {
        if (!live) return;
        setFolder(f);
        setError('');
      })
      // The last good listing stays, so there is a way back.
      .catch((e: unknown) => live && setError(String(e instanceof Error ? e.message : e)));
    return () => {
      live = false;
    };
  }, [installer, query]);

  // Typing browses too, once it pauses.
  useEffect(() => {
    if (text === query) return;
    const id = setTimeout(() => setQuery(text), 300);
    return () => clearTimeout(id);
  }, [text, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !naming) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [naming, onClose]);

  function go(path: string) {
    setText(path);
    setQuery(path);
  }

  async function create() {
    if (!folder || name.trim() === '') return;
    try {
      go(await installer.makeDir(folder.path, name.trim()));
      setNaming(false);
      setNameError('');
    } catch (e) {
      setNameError(String(e instanceof Error ? e.message : e));
    }
  }

  const roots = folder?.roots ?? [];
  // The longest matching root, since one root can sit inside another.
  const activeRoot = roots.filter((r) => underRoot(r, text)).sort((a, b) => b.length - a.length)[0];

  // The chooser takes the whole window instead of GlimStone's narrower window
  // card, so a long path and the folder list have room. A press beside it
  // leaves it open, so a typed path or folder name is not lost to a stray click.
  return createPortal(
    <div className="glim-modal-backdrop items-stretch">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="glim-modal-card mt-2 max-h-none max-w-none gap-3 p-5 pt-6"
      >
        <h2 id={titleId} className="flex items-center">
          <Badge tone="heading" size="heading" insetStart={5}>
            {t('title.chooser')}
          </Badge>
        </h2>

        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setQuery(text);
          }}
        >
          <Button
            label={t('button.up')}
            labelKey="button.up"
            variant="icon"
            tone="subtle"
            disabled={!folder?.parent}
            onClick={() => folder?.parent && go(folder.parent)}
          />
          <TextField
            dir="ltr"
            autoFocus
            value={text}
            aria-label={t('chooser.path')}
            onChange={(e) => setText(e.target.value)}
          />
        </form>

        {roots.length > 1 && (
          <div role="group" aria-label={t('chooser.drives')} className="glim-sel glim-sel--chip flex-wrap" dir="ltr">
            {roots.map((root) => {
              const on = root === activeRoot;
              return (
                <button
                  key={root}
                  type="button"
                  aria-pressed={on}
                  onClick={() => go(root)}
                  className={`glim-sel-seg h-7 px-3 text-sm${on ? ' glim-active' : ''}`}
                >
                  {root}
                </button>
              );
            })}
          </div>
        )}

        {/* Paths read left to right in every language, so the list does too. */}
        <div dir="ltr" className="glim-well min-h-24 flex-1 overflow-y-auto py-1">
          {folder === null && !error && (
            <p className="px-3 py-6 text-center text-subline text-stone-textMuted">{t('chooser.loading')}</p>
          )}
          {folder?.entries.map((entry) => (
            <button
              key={entry.path}
              type="button"
              onClick={() => go(entry.path)}
              className="flex w-full items-center gap-2 px-3 py-1.5 text-start text-sm text-stone-text transition-colors hover:bg-hover"
            >
              <IconFolder className="shrink-0 text-stone-textMuted" />
              <span className="truncate">{entry.name}</span>
            </button>
          ))}
          {folder && folder.entries.length === 0 && (
            <div className="glim-empty">
              <span className="glim-empty-glyph">
                <Picture draw={emptyFolderSvg} className="glim-empty-art" />
              </span>
              <p className="glim-empty-title">{t('chooser.empty')}</p>
            </div>
          )}
        </div>

        {naming ? (
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              void create();
            }}
          >
            <TextField
              autoFocus
              dir="auto"
              value={name}
              aria-label={t('chooser.newName')}
              placeholder={t('chooser.newName')}
              onChange={(e) => {
                setName(e.target.value);
                setNameError('');
              }}
              onKeyDown={(e) => {
                // Escape gives up the name, not the whole chooser.
                if (e.key === 'Escape') setNaming(false);
              }}
            />
            <Button label={t('button.create')} labelKey="button.create" type="submit" tone="neutral" disabled={name.trim() === ''} />
          </form>
        ) : (
          <div>
            <Button label={t('button.newFolder')} labelKey="button.newFolder" tone="neutral" disabled={!folder} onClick={() => setNaming(true)} />
          </div>
        )}

        {(nameError || error) && (
          // The sentence comes from the system in English, so it keeps its own direction.
          <p role="alert" dir="auto" className="text-subline text-statusFail">
            {nameError || error}
          </p>
        )}

        <footer className="flex items-center justify-end gap-3 pt-1">
          <div ref={watchButtonRowFit} className="glim-button-row">
            <Button label={t('button.cancel')} labelKey="button.cancel" tone="neutral" size="key" onClick={onClose} />
            <Button
              label={t('button.use')}
              labelKey="button.use"
              tone="accent"
              size="key"
              disabled={text.trim() === ''}
              onClick={() => onPick(text.trim())}
            />
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
