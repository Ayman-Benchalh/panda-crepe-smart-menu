import { createRoot } from 'react-dom/client';
import { App } from '../src/App';
import { fixture } from './fixture';
import '../src/styles.css';

createRoot(document.getElementById('root')!).render(<App catalog={fixture}/>);
