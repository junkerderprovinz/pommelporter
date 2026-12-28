import { useState } from 'react';
import type { Choice, Info } from '../bridge';
import { t } from '../i18n';
import { componentName, nameList, reasonText } from '../fetches';
import type { Later } from '../run';
import { stays } from '../stays';
import { Button } from '../glimstone/react/Button';
import { IconExpand } from '../glimstone/react/glyphs';
import { IconWarning } from '../components/icons';
import { Page } from '../components/Page';
import { installedSvg, Picture, uninstalledSvg } from '../art/pictures';
import { choiceFailed, choiceLabel } from './Options';

export function Done({
  info,
  later,
  failed,
  onLaunch,
  onClose,
}: {
  info: Info;
  /** The components the app fetches itself, with why the installer did not. */
  later: Later[];
  /** The ticked choices that failed, with why. */
  failed: { choice: Choice; error: string }[];
  onLaunch: () => Promise<void>;
  onClose: () => void;
}) {
  const [launchError, setLaunchError] = useState('');
  const installed = info.mode === 'install';
  const names = later.map(({ id }) => {
    const c = info.components?.find((c) => c.id === id);
    return c ? componentName(c) : id;
  });
  const errors = later.flatMap(({ error }, i) => (error ? [`${names[i]}: ${error}`] : []));

  return (
    <Page
      actions={
        installed ? (
          <>
            <Button label={t('button.close')} labelKey="button.close" tone="neutral" size="key" onClick={onClose} />
            <Button
              label={t('button.start', { name: info.name })}
              labelKey="button.start"
              tone="accent"
              size="key"
              autoFocus
              onClick={() => onLaunch().catch((e: unknown) => setLaunchError(String(e instanceof Error ? e.message : e)))}
            />
          </>
        ) : (
          <Button label={t('button.close')} labelKey="button.close" tone="accent" size="key" autoFocus onClick={onClose} />
        )
      }
    >
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 text-center">
        {/* Two notes need the room of the picture. */}
        {!(failed.length > 0 && names.length > 0) && (
          <Picture draw={installed ? installedSvg : uninstalledSvg} className="pp-finish" />
        )}
        <p className="shrink-0 text-title font-semibold text-stone-text">
          {t(installed ? 'done.installed' : 'done.uninstalled', { name: info.name })}
        </p>
        {!installed && <p className="max-w-md text-body text-stone-textSub">{stays(info, 'note')}</p>}
        {installed && (failed.length > 0 || names.length > 0) && (
          <div className="flex min-h-0 flex-col items-center gap-4 overflow-y-auto">
            {failed.length > 0 && (
              <div role="alert" className="glim-well flex max-w-md flex-col gap-1 px-4 py-2.5 text-start">
                {failed.map(({ choice }) => (
                  <p key={choice.id} className="flex items-start gap-2 text-sm text-stone-text">
                    <IconWarning className="mt-0.5 shrink-0 text-statusWarn" width={14} height={14} />
                    <span>{choiceFailed(choice)}</span>
                  </p>
                ))}
                <Details id="choice-details" lines={failed.map(({ choice, error }) => `${choiceLabel(choice)}: ${error}`)} />
              </div>
            )}
            {names.length > 0 && (
              <div className="glim-well flex max-w-md flex-col gap-1 px-4 py-2.5 text-start">
                <p className="text-sm text-stone-text">{t('done.later', { name: info.name, list: nameList(names) })}</p>
                {later.map((f, i) => (
                  <p key={f.id} className="text-subline text-stone-textSub">
                    {t('done.reason', { component: names[i]!, reason: reasonText(f) })}
                  </p>
                ))}
                {errors.length > 0 && <Details id="fetch-details" lines={errors} />}
              </div>
            )}
          </div>
        )}
        {launchError && (
          <p role="alert" dir="auto" className="max-w-md shrink-0 text-subline text-statusFail">
            {launchError}
          </p>
        )}
      </div>
    </Page>
  );
}

/** A Details button that opens the error lines below it. */
function Details({ id, lines }: { id: string; lines: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 self-start text-subline text-stone-textMuted hover:text-stone-text"
      >
        {t('button.details')}
        <span className={`flex motion-safe:transition-transform ${open ? 'rotate-180' : ''}`}>
          <IconExpand />
        </span>
      </button>
      {open && (
        <div id={id} className="flex max-h-16 flex-col gap-1 overflow-y-auto">
          {/* The errors are in English, so each line keeps its own direction. */}
          {lines.map((e) => (
            <p key={e} dir="auto" className="text-subline break-words text-stone-textMuted select-text">
              {e}
            </p>
          ))}
        </div>
      )}
    </>
  );
}
