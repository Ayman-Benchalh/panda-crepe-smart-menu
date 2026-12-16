import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, Globe2, CakeSlice, Coffee, CupSoda, Utensils, LayoutGrid, ShoppingBasket, Croissant, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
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
    ref.current?.scrollTo(0, 0);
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

function ProductImage({ image, locale, category }: { category: string; image: Product['image']; locale: Locale }) {
  const [failed, setFailed] = useState(false);
  const Icon = ['cafes', 'thes'].includes(category) ? Coffee
    : ['cocktails', 'jus', 'smoothies', 'milkshakes', 'sodas-et-eaux'].includes(category) ? CupSoda
    : category === 'brunch' ? Croissant : category === 'crepes-salees' ? Utensils : CakeSlice;
  return image && !failed
    ? <img src={image.src} srcSet={image.srcSet} sizes="(max-width: 520px) 90vw, 30vw"
        width={image.width} height={image.height} alt={image.alt[locale]} loading="lazy" onError={() => setFailed(true)}/>
    : <div className="product-placeholder" data-group={category} aria-hidden="true"><Icon size={28} strokeWidth={1.5}/></div>;
}

const ProductCard = memo(function ProductCard({ item, categoryName, locale, select }: {
  item: Product;
  categoryName?: string;
  locale: Locale;
  select: (item: Product) => void;
}) {
  const t = copy[locale];
  return <article className="product">
    <ProductImage category={item.categoryId} image={item.image} locale={locale}/>
    <small>{categoryName}</small>
    <h3>{item.name[locale]}</h3>
    {item.description && <p>{item.description[locale]}</p>}
    <p>{item.status === 'verified'
      ? (item.variants.length > 1 ? t.from + ' ' : '') + money(Math.min(...item.variants.map(option => option.cents)), locale)
      : item.status === 'pending' ? t.pending : t.unavailable}</p>
    <button className="detail" aria-haspopup="dialog" onClick={() => select(item)}><span className="sr-only">{t.details} · {item.name[locale]}</span><span aria-hidden="true" className="directional">›</span></button>
  </article>;
});

function ProductDetail({ product, catalog, locale, add, locked }: { locked: string; product: Product; catalog: Catalog; locale: Locale; add: (line: Line) => void }) {
  const t = copy[locale];
  const [variant, setVariant] = useState(product.variants[0]?.id ?? '');
  const [extras, setExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const line = { productId: product.id, variantId: variant, extraIds: extras, quantity };
  const pricing = quote(catalog, line);
  return <div className="dialog-body">
    <div className="identity"><ProductImage category={product.categoryId} image={product.image} locale={locale}/>{catalog.categories.find(group => group.id === product.categoryId)?.name[locale]}</div>
    {locked && product.status === 'verified' && <p className="notice">{locked}</p>}
    {product.description && <p>{product.description[locale]}</p>}
    {product.status === 'verified' ? <>
      <fieldset><legend>{t.variant}</legend>{product.variants.map(item => <label className="option" key={item.id}>
        <input type="radio" name="variant" checked={variant === item.id} onChange={() => setVariant(item.id)}/>
        <span>{item.name[locale]}</span><b dir="ltr">{money(item.cents, locale)}</b>
      </label>)}</fieldset>
      {!!product.extras?.length && <fieldset><legend>{t.extras}</legend>{product.extras.map(item => <label className="option" key={item.id}>
        <input type="checkbox" checked={extras.includes(item.id)} onChange={event => setExtras(event.target.checked ? [...extras, item.id] : extras.filter(id => id !== item.id))}/>
        <span>{item.name[locale]}</span><b>+{money(item.cents, locale)}</b>
      </label>)}</fieldset>}
      <div className="dialog-actions"><Counter value={quantity} set={setQuantity} t={t}/>
        <button className="primary" disabled={!pricing || !!locked} onClick={() => add(line)}>{t.add}{pricing && <> · {money(pricing.total, locale)}</>}</button>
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
  const results = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [picker, setPicker] = useState(false);
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [selected, select] = useState<Product | null>(null);
  const [screen, setScreen] = useState<'cart' | 'summary' | 'clear' | null>(null);
  const [note, setNote] = useState(() => cart.length ? (readStorage(noteKey) ?? '').slice(0, noteLimit) : '');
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
  const groups = new Map(valid ? catalog.categories.map(group => [group.id, group.name]) : []);
  const matches = valid ? catalog.products.filter(item => !query || matchProduct(item, locale, query, groups.get(item.categoryId))) : [];
  const products = category ? matches.filter(item => item.categoryId === category) : matches;
  const matchCounts = new Map<string, number>();
  for (const item of matches) matchCounts.set(item.categoryId, (matchCounts.get(item.categoryId) ?? 0) + 1);
  const formatCount = new Intl.NumberFormat(locale);
  const categories = Array.from(groups, ([id, name]) => ({ id, name: name[locale], count: matchCounts.get(id) ?? 0 }));
  const filters = [{ id: '', name: t.all, count: matches.length }, ...categories];
  function choose(id: string) {
    setCategory(id);
    setPicker(false);
    requestAnimationFrame(() => {
      results.current?.scrollIntoView({ block: 'start' });
      rail.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
  }
  const filterButtons = filters.map(filter => <button key={filter.id} aria-pressed={category === filter.id}
    onClick={() => choose(filter.id)}>{filter.name} <span>({formatCount.format(filter.count)})</span></button>);
  const locked = offline || !!refresh;
  const summary = screen === 'summary' && !locked;

  return <>
    <a className="skip" href="#menu">{t.skip}</a>
    <header className="top"><div className="shell top-inner">
      <a className="wordmark" dir="ltr" href="#home">Panda <span>Crêpe</span></a>
      <nav aria-label={t.menu}><a className="nav-link" href="#menu">{t.menu}</a></nav>
      <div className="top-actions">
        <label className="language"><Globe2 size={17} aria-hidden="true"/><select aria-label={t.language} value={locale} onChange={event => { setMessage(''); setLocale(event.target.value as Locale); }}>
          {locales.map(lang => <option key={lang} value={lang} lang={lang}>{languages[lang]}</option>)}
        </select></label>
        <button className="bag" aria-label={t.cart + ' ' + count} onClick={() => setScreen('cart')}><ShoppingBag size={18}/><span>{t.cart}</span><b>{count}</b></button>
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
          <h2 id="menu-title">{t.section}</h2>
          {valid && catalog.products.some(product => product.status === 'pending') && <p className="notice review">{t.review}</p>}
          <div className="tools">
            <div className="menu-head">
              {valid && !!catalog.products.length && <label className="search"><Search size={18}/>
                <input type="search" dir={query ? "auto" : undefined} maxLength={100} aria-label={t.search} placeholder={t.placeholder} value={query} onChange={event => setQuery(event.target.value)}/>
              </label>}
              {!!categories.length && <button className="secondary picker" onClick={() => setPicker(true)}><LayoutGrid size={18}/>{t.categories}</button>}
            </div>
            {!!categories.length && <div ref={rail} className="categories" role="group" aria-label={t.menu}>{filterButtons}</div>}
          </div>
          <div ref={results} className="results">
            {!valid ? <p className="empty" role="alert">{t.catalogError}</p> : !catalog.products.length ? <div className="empty">
              <h3>{t.noMenu}</h3><p>{t.noMenuInfo}</p>
            </div> : <>
              {products.length ? <div className="grid">{products.map(item => <ProductCard
                key={item.id} item={item} categoryName={groups.get(item.categoryId)?.[locale]} locale={locale} select={select}
              />)}</div> : <div className="empty" role="status"><h3>{t.noResults}</h3><button className="secondary" onClick={() => { setQuery(''); choose(''); }}>{t.reset}</button></div>}
            </>}
          </div>
        </div>
      </section>
    </main>
    <footer><div className="shell footer-content"><span className="wordmark">Panda <span>Crêpe</span></span><span>{t.privacy}</span></div></footer>
    <div className="sr-only" role="status">{message}</div>
    {valid && <div className="sr-only" aria-live="polite">{t.menu} · {formatCount.format(products.length)}</div>}
    {picker && <Modal title={t.categories} close={() => setPicker(false)}><div className="dialog-body filter-list">{filterButtons}</div></Modal>}
    {selected && <Modal key={selected.id} title={selected.name[locale]} close={() => select(null)}>
      <ProductDetail locked={offline ? t.offline : refresh ? t.update : ''} product={selected} catalog={catalog} locale={locale} add={line => {
        if (locked || !quote(catalog, line)) return;
        setCart(previous => upsert(previous, line)); select(null); setMessage(t.added);
      }}/>
    </Modal>}
    {screen && <Modal staffView={summary} title={screen === 'clear' ? t.clear : summary ? t.order : t.cart} close={() => setScreen(screen === 'clear' ? 'cart' : null)}>
      <div className="dialog-body">
        {locked && <p className="notice">{offline ? t.offline : t.update}</p>}
        {summary && <p className="notice">{t.showStaff}</p>}
        {screen === 'clear' ? <>
          <p>{t.clearPrompt}</p>
          <div className="dialog-actions">
            <button className="secondary" onClick={() => setScreen('cart')}>{t.cancel}</button>
            <button className="primary" onClick={() => { setCart([]); setNote(''); setScreen('cart'); }}>{t.clear}</button>
          </div>
        </> : items.length ? <>
          <ul className="cart-lines">{items.map(item => <li key={lineKey(item.line)}>
            <div><strong>{item.product.name[locale]}</strong><p>{[item.variant, ...item.extras].map(choice => choice.name[locale]).join(' · ')}</p>
              {summary && <strong dir="ltr">× {item.line.quantity}</strong>}</div>
            <b dir="ltr">{money(item.total, locale)}</b>
            {!summary && <div className="line-controls">
              <Counter value={item.line.quantity} set={quantity => setCart(previous => upsert(previous, { ...item.line, quantity }, true))} t={t}/>
              <button className="text-button" onClick={() => { if (cart.length === 1) setNote(''); setCart(previous => previous.filter(line => lineKey(line) !== lineKey(item.line))); }}>{t.remove}</button>
            </div>}
          </li>)}</ul>
          <div className="total"><strong>{t.total}</strong><b dir="ltr">{money(total, locale)}</b></div>
          {summary && note.trim() && <p className="summary-note" dir="auto">{note.trim()}</p>}
          {summary && <button className="secondary" onClick={() => setScreen('cart')}>{t.back}</button>}
          {!summary && <>
            <label className="cart-note">{t.note}
              <textarea dir="auto" maxLength={noteLimit} value={note} onChange={event => setNote(event.target.value)}/>
              <small>{note.length} / {noteLimit}</small>
            </label>
            <div className="dialog-actions">
              <button className="secondary" onClick={() => setScreen('clear')}>{t.clear}</button>
              <button className="primary" disabled={locked || !valid || items.length !== cart.length} onClick={() => setScreen('summary')}>{t.present}</button>
            </div>
          </>}
        </> : <><ShoppingBasket className="basket" size={44}/><p className="empty-title">{t.empty}</p><a className="primary" href="#menu" onClick={() => setScreen(null)}>{t.browse}</a></>}
      </div>
    </Modal>}
  </>;
}
