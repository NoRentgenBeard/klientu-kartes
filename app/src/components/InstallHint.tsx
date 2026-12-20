import { IS_DEMO } from '../db/repo';
import { lv } from '../i18n/lv';
import { Sheet } from './Sheet';
import './InstallHint.css';

interface Props {
  /** Cards already saved in this browser tab: they won't move to the Home Screen app by themselves. */
  hasCards: boolean;
  onDismiss: () => void;
}

/**
 * "Pievienot sākuma ekrānam" (SPEC 6.7): shown when the app is opened in Safari instead of
 * from the Home Screen. Three steps, with the Share icon drawn the way Safari shows it.
 */
export function InstallHint({ hasCards, onDismiss }: Props) {
  const appName = IS_DEMO ? 'Kartes demo' : 'Kartes';
  return (
    <Sheet title={lv.addToHomeScreen} text={lv.installText} actions={[{ label: lv.gotIt, kind: 'primary', onClick: onDismiss }]} onDismiss={onDismiss}>
      <ol class="install__steps">
        <li>
          <span class="install__num">1</span>
          <span>
            {lv.installStep1a} <ShareIcon /> <b>{lv.share}</b> {lv.installStep1b}
          </span>
        </li>
        <li>
          <span class="install__num">2</span>
          <span>
            {lv.installStep2a} <b>{lv.addToHomeScreen}</b>
            {lv.installStep2b}
          </span>
        </li>
        <li>
          <span class="install__num">3</span>
          <span>
            {lv.installStep3} <b>{appName}</b>.
          </span>
        </li>
      </ol>
      {hasCards && <p class="install__note">{lv.installNote}</p>}
    </Sheet>
  );
}

/** Safari's Share icon: a box with an arrow pointing up. */
function ShareIcon() {
  return (
    <svg class="install__icon" width="18" height="22" viewBox="0 0 18 22" aria-hidden="true">
      <path
        d="M6 8H3.5A1.5 1.5 0 0 0 2 9.5v9A1.5 1.5 0 0 0 3.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 8H12M9 13V2M5.5 5.5 9 2l3.5 3.5"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
