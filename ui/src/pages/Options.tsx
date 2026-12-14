import { useEffect, useState } from 'react';
import type { Choice, DirCheck, Info, Installer, Options as Choices } from '../bridge';
import { language, t, type Key } from '../i18n';
import { Button } from '../glimstone/react/Button';
import { InfoBubble } from '../glimstone/react/InfoBubble';
import { Checkbox } from '../glimstone/react/Checkbox';
import { FolderChooser } from '../components/FolderChooser';
import { IconWarning } from '../components/icons';
import { Page } from '../components/Page';
import { TextField } from '../components/TextField';

const REFUSALS: Record<string, Key> = {
  relative: 'refusal.relative',
  notLocal: 'refusal.notLocal',
  noAcl: 'refusal.noAcl',
  notEmpty: 'refusal.notEmpty',
  link: 'refusal.link',
  file: 'refusal.file',
  fixed: 'refusal.fixed',
};

/** Why a folder was refused, in words a person can act on; the platform's own sentence for a code this window does not know. */
export function refusalText(check: DirCheck, name: string): string {
  const key = check.code ? REFUSALS[check.code] : undefined;
  return key ? t(key, { name }) : (check.detail ?? '');
}

/** A checkbox row of the window: its words flush with the labels above, its box at the right edge and level with the first line. */
export const CHECKBOX_ROW = '-mx-[var(--space-3)] flex-row-reverse items-start justify-between text-[length:var(--text-body)] leading-5 [&>.glim-checkbox-box]:mt-px';

/** A choice's text in the language the window speaks, else in English. */
export function choiceLabel(choice: Choice, lang = language()): string {
  return choice.label[lang] ?? choice.label.en ?? choice.id;
}

/** A choice's info bubble in the language the window speaks, else in English; none when the app gives none. */
export function choiceHint(choice: Choice, lang = language()): string | undefined {
  return choice.hint?.[lang] ?? choice.hint?.en;
}

/** What the last page says about a choice that failed: the app's own words, else the choice's name. */
export function choiceFailed(choice: Choice, lang = language()): string {
  return choice.failed?.[lang] ?? choice.failed?.en ?? t('done.choiceFailed', { choice: choiceLabel(choice, lang) });
}

export function Options({
  installer,
  info,
  choices,
  onChange,
  onInstall,
  onBack,
  onCancel,
}: {
  installer: Installer;
  info: Info;
  choices: Choices;
  onChange: (next: Choices) => void;
  onInstall: () => void;
  onBack: () => void;
  onCancel: () => void;
}) {
  const [checked, setChecked] = useState<{ dir: string; result: DirCheck } | null>(null);
  const [choosing, setChoosing] = useState(false);
  const linux = info.platform === 'linux';
  const dir = choices.dir;

  // Checked as the person types, once the typing pauses.
  useEffect(() => {
    let live = true;
    const id = setTimeout(() => {
      installer.checkDir(dir).then((result) => live && setChecked({ dir, result }));
    }, 250);
    return () => {
      live = false;
      clearTimeout(id);
    };
  }, [installer, dir]);

  const current = checked?.dir === dir ? checked.result : null;
  const refusal = current && !current.ok ? refusalText(current, info.name) : '';

  return (
    <Page
      actions={
        <>
          <Button label={t('button.cancel')} labelKey="button.cancel" tone="neutral" size="key" onClick={onCancel} />
          <Button label={t('button.back')} labelKey="button.back" tone="neutral" size="key" onClick={onBack} />
          <Button
            label={t('button.install')}
            labelKey="button.install"
            tone="accent"
            size="key"
            disabled={!current?.ok}
            onClick={onInstall}
          />
        </>
      }
    >
      <div className="my-auto flex flex-col gap-5">
        {!linux && (
          <div className="flex flex-col">
            <div className="flex items-center gap-4">
              <span className="flex shrink-0 items-center gap-1.5 text-sm text-stone-text">
                {t('options.folder')}
                <InfoBubble tip={t('options.folderHint', { name: info.name })} />
              </span>
              <span className="flex min-w-0 flex-1 items-center gap-2">
                <TextField
                  dir="ltr"
                  value={dir}
                  aria-label={t('options.folder')}
                  aria-invalid={refusal !== ''}
                  aria-describedby={refusal ? 'folder-refusal' : undefined}
                  onChange={(e) => onChange({ ...choices, dir: e.target.value })}
                />
                <Button label={t('button.browse')} labelKey="button.browse" tone="neutral" onClick={() => setChoosing(true)} />
              </span>
            </div>
            {refusal && (
              <p id="folder-refusal" role="alert" className="glim-field-error">
                <IconWarning />
                <span>{refusal}</span>
              </p>
            )}
          </div>
        )}
        <div className="flex flex-col gap-1">
          <Checkbox
            className={CHECKBOX_ROW}
            label={t(linux ? 'options.menu' : 'options.startMenu')}
            checked={choices.startMenu}
            onChange={(startMenu) => onChange({ ...choices, startMenu })}
          />
          <Checkbox
            className={CHECKBOX_ROW}
            label={t('options.desktop')}
            checked={choices.desktop}
            onChange={(desktop) => onChange({ ...choices, desktop })}
          />
          {(info.choices ?? []).map((c) => {
            const on = !!choices.choices?.[c.id];
            const set = (next: boolean) => onChange({ ...choices, choices: { ...choices.choices, [c.id]: next } });
            const hint = choiceHint(c);
            if (!hint) return <Checkbox key={c.id} className={CHECKBOX_ROW} label={choiceLabel(c)} checked={on} onChange={set} />;
            // The bubble cannot sit inside the checkbox, which is a button, so the words stand beside a bare box.
            return (
              <div key={c.id} className="flex min-h-8 items-start justify-between gap-4 text-[length:var(--text-body)] leading-5">
                <span className="flex items-center gap-1.5">
                  <span className="cursor-pointer" onClick={() => set(!on)}>
                    {choiceLabel(c)}
                  </span>
                  <InfoBubble tip={hint} />
                </span>
                <Checkbox slim className="mt-px" label={choiceLabel(c)} checked={on} onChange={set} />
              </div>
            );
          })}
        </div>
      </div>
      {choosing && (
        <FolderChooser
          installer={installer}
          value={dir}
          suggestedName={info.name}
          onClose={() => setChoosing(false)}
          onPick={(picked) => {
            onChange({ ...choices, dir: picked });
            setChoosing(false);
          }}
        />
      )}
    </Page>
  );
}
