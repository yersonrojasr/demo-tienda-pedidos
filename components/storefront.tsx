'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowRight, Check, Clock3, Heart, Leaf, MapPin, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, Truck, X } from 'lucide-react'

type Product = { id: number; name: string; detail: string; price: number; category: string; mark: string; tone: string }
const products: Product[] = [
  { id: 1, name: 'Jabón de avena', detail: 'Barra artesanal · 100 g', price: 1850, category: 'Cuidado Personal', mark: 'AV', tone: 'sage' },
  { id: 2, name: 'Crema de manos', detail: 'Caléndula · 60 ml', price: 3200, category: 'Cuidado Personal', mark: 'CA', tone: 'peach' },
  { id: 3, name: 'Infusión de manzanilla', detail: 'Mezcla natural · 20 bolsitas', price: 2650, category: 'Bienestar', mark: 'MA', tone: 'yellow' },
  { id: 4, name: 'Aceite esencial', detail: 'Eucalipto · 15 ml', price: 4900, category: 'Bienestar', mark: 'EU', tone: 'blue' },
  { id: 5, name: 'Bálsamo labial', detail: 'Manteca de cacao · 10 g', price: 2100, category: 'Cuidado Personal', mark: 'MC', tone: 'pink' },
  { id: 6, name: 'Limpiador multiuso', detail: 'Aroma cítrico · 500 ml', price: 3750, category: 'Hogar', mark: 'LC', tone: 'sage' },
  { id: 7, name: 'Sales de baño', detail: 'Lavanda · 250 g', price: 3400, category: 'Bienestar', mark: 'LV', tone: 'blue' },
  { id: 8, name: 'Jabón para platos', detail: 'Barra vegetal · 180 g', price: 1950, category: 'Hogar', mark: 'BV', tone: 'yellow' },
]
const categories = ['Todos', 'Cuidado Personal', 'Bienestar', 'Hogar']
const whatsappBase = 'https://wa.me/50600000000'
const formatPrice = (price: number) => `₡${price.toLocaleString('es-CR')}`

export function Storefront() {
  const [category, setCategory] = useState('Todos')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<Record<number, number>>({})
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [name, setName] = useState('')
  const [delivery, setDelivery] = useState('Retiro en tienda')
  const [note, setNote] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'Todos' || product.category === category
    const matchesSearch = `${product.name} ${product.detail}`.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  }), [category, search])
  const cartItems = products.filter((product) => cart[product.id] > 0)
  const itemCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  const total = cartItems.reduce((sum, product) => sum + product.price * cart[product.id], 0)
  const updateQuantity = (id: number, change: number) => setCart((current) => {
    const next = (current[id] ?? 0) + change
    if (next <= 0) { const { [id]: _removed, ...rest } = current; return rest }
    return { ...current, [id]: next }
  })
  const sendOrder = () => {
    if (!cartItems.length) return
    const lines = [
      'Hola, quiero hacer un pedido en El Roble:',
      ...cartItems.map((product) => `• ${product.name} x${cart[product.id]} — ${formatPrice(product.price * cart[product.id])}`),
      `Total estimado: ${formatPrice(total)}`,
      `Entrega: ${delivery}`,
      name.trim() ? `Nombre: ${name.trim()}` : '',
      note.trim() ? `Nota: ${note.trim()}` : '',
      '',
      'Entiendo que disponibilidad y entrega se confirman por este medio.'
    ].filter(Boolean)
    window.open(`${whatsappBase}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="El Roble, inicio"><span className="brand-mark"><Leaf size={20} /></span><span>El Roble <small>· Tienda y Botica</small></span></a>
        <nav className={`desktop-nav ${mobileMenu ? 'is-open' : ''}`} aria-label="Navegación principal">
          <a href="#nosotros" onClick={() => setMobileMenu(false)}>Nosotros</a><a href="#productos" onClick={() => setMobileMenu(false)}>Productos</a><a href="#ubicacion" onClick={() => setMobileMenu(false)}>Ubicación</a>
        </nav>
        <div className="header-actions"><a className="header-whatsapp" href={`${whatsappBase}?text=Hola%2C%20quiero%20consultar%20por%20productos%20de%20El%20Roble`} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.3 1.27.48 1.71.62.72.23 1.37.2 1.89.12.58-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35ZM12.04 21.5h-.01a9.46 9.46 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.46 9.46 0 0 1-1.45-5.03c0-5.24 4.26-9.5 9.49-9.5 2.54 0 4.92.99 6.72 2.79a9.44 9.44 0 0 1 2.78 6.72c0 5.24-4.26 9.46-9.51 9.46ZM20.1 3.9A11.38 11.38 0 0 0 12.05.56C5.77.56.66 5.67.66 11.95c0 2.01.53 3.97 1.53 5.7L.56 23.6l6.1-1.6a11.4 11.4 0 0 0 5.39 1.37h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.35-8.08Z" /></svg><span>WhatsApp</span></a><button className="header-bag" onClick={() => setDrawerOpen(true)} aria-label={`Abrir pedido, ${itemCount} artículos`}><ShoppingBag size={18} /><span className="bag-count">{itemCount}</span></button><button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label={mobileMenu ? 'Cerrar menú' : 'Abrir menú'}>{mobileMenu ? <X /> : <Menu />}</button></div>
      </header>

      <section id="inicio" className="hero">
        <div className="hero-copy"><div className="open-pill"><span /> Abierto hoy · 8:00 a. m. – 5:30 p. m.</div><p className="eyebrow">BOTICA & TIENDA NATURAL · COSTA RICA</p><h1>Lo esencial,<br /><em>bien elegido.</em></h1><p className="hero-description">Cuidado diario, bienestar y hogar en un solo lugar. Te atendemos de cerca y coordinamos tu pedido por WhatsApp.</p><div className="hero-buttons"><a className="button button-primary" href="#productos">Ver productos <ArrowDown size={17} /></a><a className="button button-quiet" href={`${whatsappBase}?text=Hola%2C%20quiero%20consultar%20por%20productos%20de%20El%20Roble`} target="_blank" rel="noreferrer">Consultar por WhatsApp <ArrowRight size={16} /></a></div><div className="hero-note"><Check size={15} /> Sin cobro en línea · Atención directa</div></div>
        <div className="hero-visual"><Image src="/el-roble-shop.png" alt="Productos naturales ordenados en el mostrador de una tienda de barrio" fill priority sizes="(max-width: 800px) 100vw, 52vw" className="hero-image" /><div className="image-caption"><span className="caption-leaf"><Leaf size={17} /></span><span><strong>Lo natural, cerca de casa.</strong><small>Una tienda hecha para el día a día.</small></span></div><div className="photo-stamp">EL ROBLE<br /><span>DESDE SIEMPRE, CERCA</span></div></div>
      </section>

      <section id="nosotros" className="about-section section-wrap"><div className="about-heading"><p className="eyebrow">UN POCO DE NOSOTROS</p><h2>Una tienda pequeña,<br />con todo lo que importa.</h2></div><div className="about-body"><p>En El Roble reunimos productos útiles para cuidarte y cuidar tu casa. Elegimos con atención, te asesoramos sin prisa y hacemos que pedir sea fácil.</p><a href="#ubicacion" className="text-link">Conocé cómo encontrarnos <ArrowRight size={16} /></a></div><div className="promise-grid"><article><span className="promise-icon"><Sparkles size={19} /></span><h3>Selección cuidada</h3><p>Opciones prácticas y productos que nos gustan recomendar.</p></article><article><span className="promise-icon"><Heart size={19} /></span><h3>Atención cercana</h3><p>Te ayudamos a encontrar justo lo que necesitás.</p></article><article><span className="promise-icon"><Truck size={19} /></span><h3>Entrega a coordinar</h3><p>Retirá en tienda o conversemos sobre el envío.</p></article><article><span className="promise-icon"><Check size={19} /></span><h3>Precios claros</h3><p>Ves el precio antes de enviar tu pedido.</p></article></div></section>

      <section id="productos" className="catalog-section"><div className="section-wrap"><div className="catalog-heading"><div><p className="eyebrow">HECHO PARA TU DÍA A DÍA</p><h2>Un buen lugar<br className="mobile-break" /> para empezar.</h2></div><p>Explorá la selección y armá tu pedido. Confirmamos existencias y entrega por WhatsApp.</p></div><div className="catalog-tools"><div className="category-tabs" role="tablist" aria-label="Filtrar productos por categoría">{categories.map((item) => <button key={item} role="tab" aria-selected={category === item} className={category === item ? 'category-tab active' : 'category-tab'} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search-field"><Search size={17} /><span className="sr-only">Buscar productos</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar en la tienda" /></label></div>
          <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}><div className={`product-art ${product.tone}`} aria-hidden="true"><span className="product-sigil">{product.mark}</span><span className="art-line art-line-one" /><span className="art-line art-line-two" /><span className="art-circle" /></div><div className="product-meta"><span>{product.category}</span><button className="add-product" onClick={() => updateQuantity(product.id, 1)} aria-label={`Agregar ${product.name}`}><Plus size={15} /> Agregar</button></div><h3>{product.name}</h3><p>{product.detail}</p><div className="product-bottom"><strong>{formatPrice(product.price)}</strong>{cart[product.id] > 0 && <div className="quantity-control" aria-label={`Cantidad de ${product.name}`}><button onClick={() => updateQuantity(product.id, -1)} aria-label={`Quitar uno de ${product.name}`}><Minus size={14} /></button><span>{cart[product.id]}</span><button onClick={() => updateQuantity(product.id, 1)} aria-label={`Agregar uno de ${product.name}`}><Plus size={14} /></button></div>}</div></article>)}</div>
          {visibleProducts.length === 0 && <div className="empty-results"><p>No encontramos productos con esa búsqueda.</p><button onClick={() => { setSearch(''); setCategory('Todos') }}>Ver todos los productos</button></div>}
          <p className="catalog-disclaimer">Catálogo, productos y precios de ejemplo. La disponibilidad real se confirma por WhatsApp.</p>
        </div></section>

      <section id="ubicacion" className="location-section section-wrap"><div className="location-copy"><p className="eyebrow">PASÁ A SALUDAR</p><h2>Por aquí<br />nos encontrás.</h2><p className="location-intro">Estamos en el corazón del barrio. Si venís por primera vez, escribinos y te ayudamos a llegar.</p><div className="address-line"><MapPin size={19} /><span><strong>Parque Central de Quepos</strong><small>Av. 0A, Quepos, Puntarenas, Costa Rica</small></span></div><div className="hours-line"><Clock3 size={19} /><div><strong>Horario de atención</strong><p>Lunes a viernes <span>8:00 a. m. – 5:30 p. m.</span></p><p>Sábado <span>8:00 a. m. – 1:00 p. m.</span></p><p>Domingo <span>Cerrado</span></p></div></div><a className="button button-primary map-button" href="https://www.google.com/maps/search/?api=1&amp;query=Parque+Central+de+Quepos%2C+Puntarenas%2C+Costa+Rica" target="_blank" rel="noreferrer">Abrir Google Maps <ArrowRight size={16} /></a></div><div className="location-card"><iframe className="location-map w-full" title="Mapa del Parque Central de Quepos" src="https://maps.google.com/maps?q=Parque+Central+de+Quepos%2C+Puntarenas%2C+Costa+Rica&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="map-card-caption"><span>Parque Central de Quepos</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Parque+Central+de+Quepos%2C+Puntarenas%2C+Costa+Rica" target="_blank" rel="noreferrer">Ver mapa <ArrowRight size={14} /></a></div></div></section>

      <footer className="site-footer"><a className="brand footer-brand" href="#inicio"><span className="brand-mark"><Leaf size={18} /></span><span>El Roble <small>· Tienda y Botica</small></span></a><p>Una demo ilustrativa para Fali Digital.<br />Hecha con cariño en Costa Rica.</p><div className="footer-links"><a href={`${whatsappBase}?text=Hola%2C%20El%20Roble`} target="_blank" rel="noreferrer">WhatsApp</a><a href="#productos">Productos</a><a href="#ubicacion">Ubicación</a></div><span className="copyright">© 2025 El Roble · Proyecto demostrativo</span></footer>

      {itemCount > 0 && !drawerOpen && <button className="floating-cart" onClick={() => setDrawerOpen(true)}><span className="floating-cart-icon"><ShoppingBag size={18} /><span>{itemCount}</span></span><span>Ver pedido ({itemCount})</span><strong>{formatPrice(total)}</strong><ArrowRight size={17} /></button>}
      <a className="floating-whatsapp" href={`${whatsappBase}?text=Hola%2C%20quiero%20consultar%20por%20productos%20de%20El%20Roble`} target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp"><span>¿Te ayudamos?</span><span className="wa-icon">◔</span></a>

      {drawerOpen && <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDrawerOpen(false) }}><aside className="order-drawer" role="dialog" aria-modal="true" aria-labelledby="order-title"><div className="drawer-header"><div><p className="eyebrow">TU SELECCIÓN</p><h2 id="order-title">Tu pedido</h2></div><button className="drawer-close" onClick={() => setDrawerOpen(false)} aria-label="Cerrar pedido"><X /></button></div>{cartItems.length === 0 ? <div className="empty-cart"><span><ShoppingBag size={25} /></span><h3>Tu pedido está vacío</h3><p>Agregá productos del catálogo para empezar.</p><button onClick={() => setDrawerOpen(false)}>Volver al catálogo</button></div> : <><div className="drawer-items">{cartItems.map((product) => <div className="drawer-item" key={product.id}><div className={`mini-product-art ${product.tone}`}>{product.mark}</div><div className="drawer-item-info"><strong>{product.name}</strong><small>{formatPrice(product.price)} c/u</small><div className="quantity-control"><button onClick={() => updateQuantity(product.id, -1)} aria-label={`Quitar uno de ${product.name}`}><Minus size={13} /></button><span>{cart[product.id]}</span><button onClick={() => updateQuantity(product.id, 1)} aria-label={`Agregar uno de ${product.name}`}><Plus size={13} /></button></div></div><strong className="line-total">{formatPrice(product.price * cart[product.id])}</strong></div>)}</div><div className="order-fields"><label>Tu nombre <span>(opcional)</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="¿Cómo te llamás?" /></label><label>Preferencia de entrega<select value={delivery} onChange={(event) => setDelivery(event.target.value)}><option>Retiro en tienda</option><option>Coordinar envío</option></select></label><label>Nota u observación <span>(opcional)</span><textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="¿Algo más que debamos saber?" rows={3} /></label></div><div className="drawer-total"><span>Total estimado</span><strong>{formatPrice(total)}</strong></div><p className="order-disclaimer">Sin cobro en línea ni registro de cuenta. Disponibilidad final y entrega se confirman por WhatsApp.</p><button className="send-order" onClick={sendOrder}>Enviar pedido por WhatsApp <ArrowRight size={17} /></button></>}</aside></div>}
    </main>
  )
}
