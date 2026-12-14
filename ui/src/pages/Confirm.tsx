import type { ReactNode } from 'react';
import type { Info, Removal } from '../bridge';
import { t } from '../i18n';
import { stays } from '../stays';
import { Button } from '../glimstone/react/Button';
import { Checkbox } from '../glimstone/react/Checkbox';
import { CHECKBOX_ROW } from './Options';
import { Page } from '../components/Page';

function List({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="glim-well flex flex-col gap-2 px-4 py-3">
      <p className="glim-eyebrow">{title}</p>
      <ul className="flex flex-col gap-1.5 text-sm text-stone-text">{children}</ul>
    </div>
  );
}

function Item({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-baseline gap-2">
      <span className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-stone-textMuted" />
      {children}
    </li>
  );
}

/** The uninstall question: what goes, and that the person's own things stay. */
export function Confirm({
  info,
  removal,
  onChange,
  onUninstall,
  onCancel,
}: {
  info: Info;
  removal: Removal;
  onChange: (next: Removal) => void;
  onUninstall: () => void;
  onCancel: () => void;
}) {
  const linux = info.platform === 'linux';
  const version = info.existing?.version ?? info.version;

  return (
    <Page
      actions={
        <>
          <Button label={t('button.cancel')} labelKey="button.cancel" tone="neutral" size="key" autoFocus onClick={onCancel} />
          {/* Not the accent and not red: the page's sentence is what asks. */}
          <Button label={t('button.uninstall')} labelKey="button.uninstall" tone="neutral" size="key" onClick={onUninstall} />
        </>
      }
    >
      <div className="my-auto flex flex-col gap-4">
        <div className="flex justify-center text-center">
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="text-title font-semibold text-stone-text">{info.name}</p>
            <p className="text-body text-stone-textSub">{t('confirm.lead', { name: info.name, version })}</p>
            {info.existing && (
              <p dir="ltr" className="truncate text-start font-mono text-meta text-stone-textMuted">
                {info.existing.dir}
              </p>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <List title={t('confirm.removed')}>
            <Item>{t('confirm.program')}</Item>
            <Item>{t(linux ? 'options.menu' : 'options.startMenu')}</Item>
            <Item>{t('options.desktop')}</Item>
            {!linux && <Item>{t('confirm.updates')}</Item>}
          </List>
          <List title={t('confirm.kept')}>
            <Item>{stays(info, 'item')}</Item>
          </List>
        </div>
        {!linux && (
          <Checkbox
            className={CHECKBOX_ROW}
            label={t('confirm.windowData', { name: info.name })}
            checked={removal.windowData}
            onChange={(windowData) => onChange({ ...removal, windowData })}
          />
        )}
      </div>
    </Page>
  );
}
