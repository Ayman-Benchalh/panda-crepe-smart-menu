import { createRoot } from 'react-dom/client';
import { App } from '../src/App';
import { provisionalCatalog } from '../src/data/catalog';
import '../src/styles.css';

createRoot(document.getElementById('root')!).render(<App catalog={provisionalCatalog}/>);
