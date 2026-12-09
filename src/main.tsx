import {createRoot,hydrateRoot} from 'react-dom/client';
import CleanApp from './CleanApp';
const root=document.getElementById('root')!;
if(root.dataset.prerendered==='true' && !window.location.search){hydrateRoot(root,<CleanApp/>)}else{createRoot(root).render(<CleanApp/>)}
