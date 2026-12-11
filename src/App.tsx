import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ChevronRight, Globe2, Image as ImageIcon, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { lineKey, locales, matchProduct, maxQuantity, money, quote, restoreCart, upsert, validCatalog, type Catalog, type Line, type Locale, type Product } from './catalog';
import { copy, readStorage, writeStorage } from './i18n';

const cartKey = 'panda-cart-v1';
const noteKey = 'panda-cart-note-v1';
const noteLimit = 160;
const langKey = 'panda-lang';
const languages = { fr: 'FR', ar: 'العربية', en: 'EN' };
type T = typeof copy.fr;

function Modal({ title, close, children, staffView }: { title: string; close: () => void; children: ReactNode; staffView?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    ref.current?.querySelector('h2')?.focus({ preventScroll: true });
  }, [title]);
  return <dialog className={staffView ? "staff-view" : undefined} ref={ref} aria-labelledby="dialog-title" onCancel={event => { event.preventDefault(); close(); }}>
    <header className="dialog-head"><h2 id="dialog-title" tabIndex={-1}>{title}</h2>
      <button className="icon" onClick={close} aria-label={document.documentElement.lang in copy ? copy[document.documentElement.lang as Locale].close : copy.fr.close}><X size={20}/></button>
    </header>
    {children}
  </dialog>;
}

function Counter({ value, set, t }: { value: number; set: (value: number) => void; t: T }) {
  return <div className="counter" role="group" aria-label={t.quantity}>
    <button className="icon" aria-label={t.less} disabled={value <= 1} onClick={() => set(value - 1)}><Minus size={16}/></button>
    <output>{value}</output>
    <button className="icon" aria-label={t.more} disabled={value >= maxQuantity} onClick={() => set(value + 1)}><Plus size={16}/></button>
  </div>;
}

function ProductImage({ image, locale }: { image: Product['image']; locale: Locale }) {
  const [failed, setFailed] = useState(false);
  return image && !failed
    ? <img src={image.src} srcSet={image.srcSet} sizes="(max-width: 520px) 90vw, 30vw"
        width={image.width} height={image.height} alt={image.alt[locale]} loading="lazy" onError={() => setFailed(true)}/>
    : <div className="product-placeholder" aria-hidden="true"><ImageIcon size={22}/></div>;
}

function ProductDetail({ product, catalog, locale, add }: { product: Product; catalog: Catalog; locale: Locale; add: (line: Line) => void }) {
  const t = copy[locale];
  const [variant, setVariant] = useState(product.variants[0]?.id ?? '');
  const [extras, setExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const line = { productId: product.id, variantId: variant, extraIds: extras, quantity };
  const pricing = quote(catalog, line);
  return <div className="dialog-body">
    {product.image && <ProductImage image={product.image} locale={locale}/>}
    {product.description && <p>{product.description[locale]}</p>}
    {product.status === 'verified' ? <>
      <fieldset><legend>{t.variant}</legend>{product.variants.map(item => <label className="option" key={item.id}>
        <input type="radio" name="variant" checked={variant === item.id} onChange={() => setVariant(item.id)}/>
        <span>{item.name[locale]}</span><b>{money(item.cents, locale)}</b>
      </label>)}</fieldset>
      {!!product.extras?.length && <fieldset><legend>{t.extras}</legend>{product.extras.map(item => <label className="option" key={item.id}>
        <input type="checkbox" checked={extras.includes(item.id)} onChange={event => setExtras(event.target.checked ? [...extras, item.id] : extras.filter(id => id !== item.id))}/>
        <span>{item.name[locale]}</span><b>+{money(item.cents, locale)}</b>
      </label>)}</fieldset>}
      <div className="dialog-actions"><Counter value={quantity} set={setQuantity} t={t}/>
        <button className="primary" disabled={!pricing} onClick={() => add(line)}>{t.add}{pricing && <> · {money(pricing.total, locale)}</>}</button>
      </div>
    </> : <p className="notice">{product.status === 'pending' ? t.pending : t.unavailable}</p>}
  </div>;
}

function HeroArt({ t }: { t: T }) {
  const ref = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  return <figure className="hero-art">
    <div ref={ref} onPointerEnter={event => {
      const panel = ref.current;
      if (!initialized.current && panel && event.pointerType === 'mouse' && matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
        initialized.current = true;
        void import('./tilt').then(({ enableTilt }) => enableTilt(panel)).catch(() => {});
      }
    }}>
      <picture>
        <source type="image/avif" srcSet="/hero-480.avif 480w, /hero-960.avif 960w" sizes="(max-width: 760px) 92vw, 48vw"/>
        <img src="/hero-960.webp" srcSet="/hero-480.webp 480w, /hero-960.webp 960w" sizes="(max-width: 760px) 92vw, 48vw" width="960" height="720" alt={t.image} fetchPriority="high"/>
      </picture>
    </div>
    <figcaption>{t.illustration}</figcaption>
  </figure>;
}

export function App({ catalog, refresh }: { catalog: Catalog; refresh?: () => void }) {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = readStorage(langKey);
    return locales.find(item => item === saved) ?? 'fr';
  });
  const t = copy[locale];
  const [cart, setCart] = useState(() => restoreCart(catalog, readStorage(cartKey)));
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [selected, select] = useState<Product | null>(null);
  const [screen, setScreen] = useState<'cart' | 'summary' | 'clear' | null>(null);
  const [note, setNote] = useState(() => (readStorage(noteKey) ?? '').slice(0, noteLimit));
  const [message, setMessage] = useState('');
  const [offline, setOffline] = useState(!navigator.onLine);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.title = 'Panda Crêpe — ' + t.menu;
    writeStorage(langKey, locale);
  }, [locale, t.menu]);
  useEffect(() => writeStorage(cartKey, JSON.stringify(cart)), [cart]);
  useEffect(() => writeStorage(noteKey, note), [note]);
  useEffect(() => {
    const sync = () => setOffline(!navigator.onLine);
    window.addEventListener('offline', sync);
    window.addEventListener('online', sync);
    return () => { window.removeEventListener('offline', sync); window.removeEventListener('online', sync); };
  }, []);
  const valid = validCatalog(catalog);
  const items = valid ? cart.flatMap(line => {
    const price = quote(catalog, line);
    return price ? [{ line, ...price }] : [];
  }) : [];
  const total = items.reduce((sum, item) => sum + item.total, 0);
  const count = items.reduce((sum, item) => sum + item.line.quantity, 0);
  const matches = valid ? catalog.products.filter(item => matchProduct(item, locale, query)) : [];
  const products = category ? matches.filter(item => item.categoryId === category) : matches;
  const matchCounts = new Map<string, number>();
  for (const item of matches) matchCounts.set(item.categoryId, (matchCounts.get(item.categoryId) ?? 0) + 1);
  const formatCount = new Intl.NumberFormat(locale);
  const categories = catalog.categories.filter(item => catalog.products.some(product => product.categoryId === item.id));

  return <>
    <a className="skip" href="#menu">{t.skip}</a>
    <header className="top"><div className="shell top-inner">
      <a className="wordmark" href="#home">Panda <span>Crêpe</span></a>
      <nav aria-label={t.menu}><a className="nav-link" href="#menu">{t.menu}</a></nav>
      <div className="top-actions">
        <label className="language"><Globe2 size={17} aria-hidden="true"/><select aria-label={t.language} value={locale} onChange={event => setLocale(event.target.value as Locale)}>
          {locales.map(lang => <option key={lang} value={lang} lang={lang}>{languages[lang]}</option>)}
        </select></label>
        <button className="bag" onClick={() => setScreen('cart')}><ShoppingBag size={18}/><span>{t.cart}</span><b>{count}</b></button>
      </div>
    </div></header>

    <main id="home">
      {offline && <div className="status-strip" role="status">{t.offline}</div>}
      {refresh && <button className="status-strip" onClick={refresh}>{t.update}</button>}
      <section className="shell hero" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="brand-label">{t.heroAccent}</p><h1 id="hero-title">{t.hero}</h1>
          <p className="intro">{t.intro}</p><a href="#menu" className="primary">{t.seeMenu}<ArrowDown size={17}/></a>
        </div>
        <HeroArt t={t}/>
      </section>
      <section id="menu" className="menu" tabIndex={-1} aria-labelledby="menu-title">
        <div className="shell">
          <div className="menu-head"><h2 id="menu-title">{t.section}</h2>
            {valid && !!catalog.products.length && <label className="search"><Search size={18}/>
              <input type="search" aria-label={t.search} placeholder={t.placeholder} value={query} onChange={event => setQuery(event.target.value)}/>
            </label>}
          </div>
          {valid && catalog.products.some(product => product.status === 'pending') && <p className="notice review">{t.review}</p>}
          {!valid ? <p className="empty" role="alert">{t.catalogError}</p> : !catalog.products.length ? <div className="empty">
            <h3>{t.noMenu}</h3><p>{t.noMenuInfo}</p>
          </div> : <>
            <div className="categories" role="group" aria-label={t.menu}>
              <button aria-pressed={!category} onClick={() => setCategory('')}>{t.all} ({formatCount.format(matches.length)})</button>
              {categories.map(item => <button key={item.id} aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>
                {item.name[locale]} ({formatCount.format(matchCounts.get(item.id) ?? 0)})
              </button>)}
            </div>
            {products.length ? <div className="grid">{products.map(item => <article className="product" key={item.id}>
              <ProductImage image={item.image} locale={locale}/>
              <h3>{item.name[locale]}</h3>
              {item.description && <p>{item.description[locale]}</p>}
              <p>{item.status === 'verified'
                ? (item.variants.length > 1 ? t.from + ' ' : '') + money(Math.min(...item.variants.map(option => option.cents)), locale)
                : item.status === 'pending' ? t.pending : t.unavailable}</p>
              <button className="secondary" onClick={() => select(item)}>{t.details}<ChevronRight className="directional" size={16}/></button>
            </article>)}</div> : <p className="empty">{t.noResults}</p>}
          </>}
        </div>
      </section>
    </main>
    <footer><div className="shell footer-content"><span className="wordmark">Panda <span>Crêpe</span></span><span>{t.privacy}</span></div></footer>
    <div className="sr-only" role="status">{message}</div>
    {selected && <Modal key={selected.id} title={selected.name[locale]} close={() => select(null)}>
      <ProductDetail product={selected} catalog={catalog} locale={locale} add={line => {
        if (!quote(catalog, line)) return;
        setCart(previous => upsert(previous, line)); select(null); setMessage(t.added);
      }}/>
    </Modal>}
    {screen && <Modal staffView={screen === 'summary'} title={screen === 'clear' ? t.clear : screen === 'cart' ? t.cart : t.order} close={() => setScreen(screen === 'clear' ? 'cart' : null)}>
      <div className="dialog-body">
        {screen === 'summary' && <p className="notice">{t.showStaff}</p>}
        {screen === 'clear' ? <>
          <p>{t.clearPrompt}</p>
          <div className="dialog-actions">
            <button className="secondary" onClick={() => setScreen('cart')}>{t.cancel}</button>
            <button className="primary" onClick={() => { setCart([]); setNote(''); setScreen('cart'); }}>{t.clear}</button>
          </div>
        </> : items.length ? <>
          <ul className="cart-lines">{items.map(item => <li key={lineKey(item.line)}>
            <div><strong>{item.product.name[locale]}</strong><p>{[item.variant, ...item.extras].map(choice => choice.name[locale]).join(' · ')}</p>
              {screen === 'summary' && <span>× {item.line.quantity}</span>}</div>
            <b>{money(item.total, locale)}</b>
            {screen === 'cart' && <div className="line-controls">
              <Counter value={item.line.quantity} set={quantity => setCart(previous => upsert(previous, { ...item.line, quantity }, true))} t={t}/>
              <button className="text-button" onClick={() => setCart(previous => previous.filter(line => lineKey(line) !== lineKey(item.line)))}>{t.remove}</button>
            </div>}
          </li>)}</ul>
          <div className="total"><strong>{t.total}</strong><b>{money(total, locale)}</b></div>
          {screen === 'summary' && note.trim() && <p className="summary-note" dir="auto">{note.trim()}</p>}
          {screen === 'cart' && <>
            <label className="cart-note">{t.note}
              <textarea dir="auto" maxLength={noteLimit} value={note} onChange={event => setNote(event.target.value)}/>
              <small>{note.length} / {noteLimit}</small>
            </label>
            <div className="dialog-actions">
              <button className="secondary" onClick={() => setScreen('clear')}>{t.clear}</button>
              <button className="primary" disabled={!valid || items.length !== cart.length} onClick={() => setScreen('summary')}>{t.present}</button>
            </div>
          </>}
        </> : <><p>{t.empty}</p><a className="primary" href="#menu" onClick={() => setScreen(null)}>{t.browse}</a></>}
      </div>
    </Modal>}
  </>;
}
