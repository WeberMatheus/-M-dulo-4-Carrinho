// 🔒 NÚCLEO. Monta header e footer. Toda página chama mountLayout().
import { renderHeader } from './header.js';
import { renderFooter } from './footer.js';

export function mountLayout() {
  renderHeader(document.getElementById('app-header'));
  renderFooter(document.getElementById('app-footer'));
}
