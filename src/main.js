import '@fontsource/eb-garamond/400.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/dm-mono/400.css';
import './styles.css';
import './app.js';
import './updater.js';
import { isTauri } from '@tauri-apps/api/core';
import { getCurrentWindow } from '@tauri-apps/api/window';

if (isTauri()) {
  const nativeWindow = getCurrentWindow();
  document.documentElement.classList.add('native-window');
  const actions = {
    'window-minimize': () => nativeWindow.minimize(),
    'window-maximize': () => nativeWindow.toggleMaximize(),
    'window-close': () => nativeWindow.close(),
  };
  for (const [id, action] of Object.entries(actions)) {
    document.getElementById(id).addEventListener('click', async () => {
      try { await action(); }
      catch (error) {
        console.error('Window action failed:', error);
        const toast = document.getElementById('toast');
        toast.textContent = 'Window action unavailable.';
        toast.classList.add('visible');
        setTimeout(() => toast.classList.remove('visible'), 3500);
      }
    });
  }
} else {
  document.querySelector('.window-controls').hidden = true;
}
