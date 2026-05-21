import React, { useState, useEffect, createContext, useContext, useReducer, useRef, useCallback } from 'react';

// ============================================================
// GOOGLE FONTS + GLOBAL CSS
// ============================================================
const GlobalStyles = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      :root {
        --ink: #0a0a0f; --paper: #f8f5ef; --cream: #efe9dd; --gold: #c9a84c;
        --gold-light: #e8c97a; --gold-dark: #9a7530; --rust: #b84c2b;
        --sage: #4a6741; --mist: #8a8fa8; --fog: #d4cfc6;
        --shadow: rgba(10,10,15,0.15); --font-display: 'Cormorant Garamond', serif;
        --font-body: 'Outfit', sans-serif;
      }
      html { scroll-behavior: smooth; }
      body { font-family: var(--font-body); background: var(--paper); color: var(--ink); overflow-x: hidden; min-height: 100vh; }
      ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: var(--cream); } ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 3px; }
      ::selection { background: var(--gold-light); color: var(--ink); }
      a { text-decoration: none; color: inherit; } button { font-family: var(--font-body); cursor: pointer; } input, select { font-family: var(--font-body); }
      .book-scene { perspective: 1200px; width: 100%; height: 320px; }
      .book-3d { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1); transform: rotateY(0deg); }
      .book-card-wrap:hover .book-3d { transform: rotateY(-18deg) rotateX(4deg); }
      .book-face { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 4px 12px 12px 4px; overflow: hidden; box-shadow: -6px 6px 20px rgba(0,0,0,0.25), -2px 2px 6px rgba(0,0,0,0.15), inset -3px 0 8px rgba(0,0,0,0.2); background: var(--cream); }
      .book-face img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .book-spine { position: absolute; left: -18px; top: 0; width: 18px; height: 100%; background: linear-gradient(to right, #1a1410, #3d2b1a, #2a1f12); transform: rotateY(-90deg) translateZ(9px); transform-origin: right center; border-radius: 4px 0 0 4px; display: flex; align-items: center; justify-content: center; }
      .book-spine-text { writing-mode: vertical-rl; text-orientation: mixed; transform: rotate(180deg); font-family: var(--font-display); font-size: 10px; color: var(--gold); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-height: 90%; letter-spacing: 1px; padding: 0 2px; }
      .book-bottom { position: absolute; bottom: -8px; left: 0; right: 0; height: 8px; background: linear-gradient(to bottom, #2a2015, #1a1510); transform: rotateX(-90deg) translateZ(4px); transform-origin: bottom center; }
      @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
      @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
      @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes scaleIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
      @keyframes slideRight { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
      @keyframes pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,76,0.4); } 50% { box-shadow: 0 0 0 12px rgba(201,168,76,0); } }
      @keyframes toastIn { from { opacity: 0; transform: translateY(20px) scale(0.9); } to { opacity: 1; transform: translateY(0) scale(1); } }
      .fade-up { animation: fadeUp 0.6s ease forwards; } .scale-in { animation: scaleIn 0.5s ease forwards; } .slide-right { animation: slideRight 0.5s ease forwards; }
      .page-enter { animation: fadeUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
      .gold-text { background: linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light), var(--gold)); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: shimmer 3s linear infinite; }
      .book-card-wrap { position: relative; transition: all 0.4s ease; }
      .book-card-wrap::after { content: ''; position: absolute; inset: -2px; border-radius: 16px; background: linear-gradient(135deg, var(--gold), transparent, var(--gold-light)); opacity: 0; transition: opacity 0.4s ease; z-index: -1; filter: blur(8px); }
      .book-card-wrap:hover::after { opacity: 0.6; } .book-card-wrap:hover { transform: translateY(-12px); }
      .toast-wrap { position: fixed; bottom: 32px; right: 32px; z-index: 8000; display: flex; flex-direction: column; gap: 12px; }
      .toast { background: var(--ink); color: var(--paper); padding: 14px 20px; border-radius: 12px; font-size: 14px; font-weight: 500; display: flex; align-items: center; gap: 10px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); border-left: 3px solid var(--gold); animation: toastIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; min-width: 260px; max-width: 360px; }
      @media (max-width: 768px) { .books-grid-main { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)) !important; } .hero-title { font-size: clamp(36px, 8vw, 72px) !important; } .cart-layout { grid-template-columns: 1fr !important; } .detail-layout { grid-template-columns: 1fr !important; } .nav-links { display: none !important; } }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); document.head.removeChild(link); };
  }, []);
  return null;
};

// ============================================================
// BOOK DATA - REAL BOOK COVER IMAGES
// ============================================================
const booksData = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 13.99,
    originalPrice: 24.99,
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1602190253i/52578297.jpg",
    category: "Fiction",
    description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To be able to stand in the Midnight Library means living with the regrets you have, but also the opportunity to explore the alternatives.",
    rating: 4.5, reviews: 2341, isbn: "978-0525559474", pages: 304, published: "2020-09-29", bestseller: true, color: "#2d4a6b"
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    price: 11.98,
    originalPrice: 27.00,
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1655988385i/40121378.jpg",
    category: "Non-Fiction",
    description: "An Easy and Proven Way to Build Good Habits and Break Bad Ones. Tiny changes, remarkable results — no matter your goals, Atomic Habits offers a proven framework for improving every day.",
    rating: 4.8, reviews: 4521, isbn: "978-0735211292", pages: 320, published: "2018-10-16", bestseller: true, color: "#4a2d6b"
  },
  {
    id: 3,
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: 14.99,
    originalPrice: 28.99,
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1597695864i/54493401.jpg",
    category: "Science Fiction",
    description: "Ryland Grace is the sole survivor on a desperate, last-chance mission — and if he fails, humanity and the earth itself will perish. Except that right now, he does not know that. He can not even remember his own name, let alone the nature of his assignment.",
    rating: 4.7, reviews: 3456, isbn: "978-0593135204", pages: 496, published: "2021-05-04", bestseller: true, color: "#1a4a3a"
  },
  {
    id: 4,
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 9.99,
    originalPrice: 16.99,
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1654371463i/18144590.jpg",
    category: "Fiction",
    description: "Paulo Coelho's enchanting novel has inspired a devoted following around the world. A fable about following your dream, it is the story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure.",
    rating: 4.3, reviews: 5678, isbn: "978-0062315007", pages: 208, published: "1988-01-01", bestseller: false, color: "#6b4a1a"
  },
  {
    id: 5,
    title: "Educated",
    author: "Tara Westover",
    price: 12.99,
    originalPrice: 22.99,
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1506026635i/35133922.jpg",
    category: "Non-Fiction",
    description: "An unforgettable memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University. A coming-of-age story about the possibility of self-reinvention.",
    rating: 4.6, reviews: 3890, isbn: "978-0399590504", pages: 352, published: "2018-02-20", bestseller: true, color: "#4a3a2a"
  },
  {
    id: 6,
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    price: 10.99,
    originalPrice: 26.00,
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1582135294i/36809135.jpg",
    category: "Fiction",
    description: "For years, rumors of the Marsh Girl have haunted Barkley Cove, a quiet town on the North Carolina coast. A part coming-of-age story, part murder mystery that unfolds across decades.",
    rating: 4.4, reviews: 6210, isbn: "978-0735219106", pages: 384, published: "2018-08-14", bestseller: false, color: "#2d5a3a"
  },
  {
    id: 7,
    title: "Dune",
    author: "Frank Herbert",
    price: 15.99,
    originalPrice: 35.00,
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1555447414i/44767458.jpg",
    category: "Science Fiction",
    description: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the spice melange.",
    rating: 4.7, reviews: 7890, isbn: "978-0441172719", pages: 688, published: "1965-08-01", bestseller: true, color: "#5a4a1a"
  },
  {
    id: 8,
    title: "Becoming",
    author: "Michelle Obama",
    price: 14.99,
    originalPrice: 32.50,
    cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1528206996i/38746485.jpg",
    category: "Non-Fiction",
    description: "In her memoir, former First Lady Michelle Obama chronicles the experiences that have shaped her — from her childhood on the South Side of Chicago to her years as an executive balancing motherhood and career.",
    rating: 4.8, reviews: 8765, isbn: "978-1524763142", pages: 448, published: "2018-11-13", bestseller: true, color: "#3a2a5a"
  }
];

// ============================================================
// CONTEXT + REDUCER
// ============================================================
const StoreContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD_CART': {
      const ex = state.cart.find(i => i.id === action.payload.id);
      if (ex) return { ...state, cart: state.cart.map(i => i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i) };
      return { ...state, cart: [...state.cart, { ...action.payload, qty: 1 }] };
    }
    case 'REMOVE_CART': return { ...state, cart: state.cart.filter(i => i.id !== action.payload) };
    case 'UPDATE_QTY': return { ...state, cart: state.cart.map(i => i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i) };
    case 'CLEAR_CART': return { ...state, cart: [] };
    case 'TOGGLE_WISH': {
      const has = state.wish.find(i => i.id === action.payload.id);
      return { ...state, wish: has ? state.wish.filter(i => i.id !== action.payload.id) : [...state.wish, action.payload] };
    }
    default: return state;
  }
};

// ============================================================
// TOAST SYSTEM
// ============================================================
const ToastContext = createContext();

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((msg, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);
  const icons = { success: '✓', error: '!', info: 'i' };
  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="toast-wrap">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            <span style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--gold)', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{icons[t.type]}</span>
            {t.msg}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// ============================================================
// STAR RATING
// ============================================================
function Stars({ rating, size = 16 }) {
  return (
    <span style={{ display: 'inline-flex', gap: 2 }}>
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{ fontSize: size, color: s <= Math.round(rating) ? 'var(--gold)' : 'var(--fog)' }}>
          {s <= Math.floor(rating) ? '★' : s - rating < 1 && s - rating > 0 ? '⯨' : '☆'}
        </span>
      ))}
    </span>
  );
}

// ============================================================
// 3D BOOK CARD
// ============================================================
function BookCard({ book, setPage, setBookId }) {
  const { state, dispatch } = useContext(StoreContext);
  const toast = useContext(ToastContext);
  const wished = state.wish.some(i => i.id === book.id);
  const inCart = state.cart.some(i => i.id === book.id);
  const discount = Math.round((1 - book.price / book.originalPrice) * 100);

  const handleAdd = (e) => {
    e.stopPropagation();
    dispatch({ type: 'ADD_CART', payload: book });
    toast(`"${book.title}" added to cart`);
  };

  const handleWish = (e) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_WISH', payload: book });
    toast(wished ? 'Removed from wishlist' : 'Added to wishlist', 'info');
  };

  return (
    <div className="book-card-wrap" style={{ cursor: 'pointer' }}>
      <div className="book-scene" onClick={() => { setBookId(book.id); setPage('detail'); }}>
        <div className="book-3d">
          <div className="book-face">
            <img src={book.cover} alt={book.title} loading="lazy" />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,15,0.92) 0%, rgba(10,10,15,0.2) 50%, transparent 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '16px', opacity: 0, transition: 'opacity 0.3s ease' }} className="book-overlay">
              <p style={{ color: '#ddd', fontSize: 12, lineHeight: 1.5, WebkitLineClamp: 3, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{book.description}</p>
            </div>
          </div>
          <div className="book-spine"><span className="book-spine-text">{book.title}</span></div>
          <div className="book-bottom" />
        </div>
      </div>
      <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6, zIndex: 2 }}>
        {book.bestseller && <span style={{ background: 'var(--gold)', color: '#000', padding: '3px 8px', borderRadius: 20, fontSize: 10, fontWeight: 700, letterSpacing: 1 }}>BESTSELLER</span>}
        {discount > 0 && <span style={{ background: 'var(--rust)', color: '#fff', padding: '3px 8px', borderRadius: 20, fontSize: 10, fontWeight: 700 }}>-{discount}%</span>}
      </div>
      <button onClick={handleWish} style={{ position: 'absolute', top: 12, right: 12, zIndex: 2, width: 36, height: 36, borderRadius: '50%', background: wished ? 'var(--rust)' : 'rgba(248,245,239,0.9)', border: 'none', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.2)', transition: 'all 0.3s ease', color: wished ? '#fff' : 'var(--ink)' }}>{wished ? '♥' : '♡'}</button>
      <div style={{ padding: '14px 4px 4px' }}>
        <h3 onClick={() => { setBookId(book.id); setPage('detail'); }} style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, color: 'var(--ink)', marginBottom: 4, lineHeight: 1.2, cursor: 'pointer' }}>{book.title}</h3>
        <p style={{ color: 'var(--mist)', fontSize: 13, marginBottom: 8 }}>{book.author}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <Stars rating={book.rating} size={13} />
          <span style={{ fontSize: 12, color: 'var(--mist)' }}>({book.reviews.toLocaleString()})</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--ink)' }}>${book.price}</span>
            <span style={{ fontSize: 13, color: 'var(--fog)', textDecoration: 'line-through', marginLeft: 6 }}>${book.originalPrice}</span>
          </div>
          <button onClick={handleAdd} style={{ background: inCart ? 'var(--sage)' : 'var(--ink)', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 12, fontWeight: 600, transition: 'all 0.3s ease', boxShadow: inCart ? '0 4px 12px rgba(74,103,65,0.4)' : '0 4px 12px rgba(10,10,15,0.3)' }}>{inCart ? '✓ In Cart' : '+ Add'}</button>
        </div>
      </div>
      <style>{`.book-card-wrap:hover .book-overlay { opacity: 1 !important; }`}</style>
    </div>
  );
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar({ page, setPage }) {
  const { state } = useContext(StoreContext);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 30); window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll); }, []);

  const navLinks = [
    { id: 'home', label: 'Home' }, { id: 'books', label: 'All Books' },
    { id: 'fiction', label: 'Fiction' }, { id: 'nonfiction', label: 'Non-Fiction' }, { id: 'scifi', label: 'Sci-Fi' },
  ];

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 1000, background: scrolled ? 'rgba(248,245,239,0.96)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid var(--fog)' : '1px solid transparent', transition: 'all 0.4s ease' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', gap: 32, height: 72 }}>
        <div onClick={() => setPage('home')} style={{ cursor: 'pointer', flexShrink: 0 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px' }}>Book<span className="gold-text">Haven</span></span>
        </div>
        <nav className="nav-links" style={{ display: 'flex', gap: 4, flex: 1 }}>
          {navLinks.map(l => (
            <button key={l.id} onClick={() => setPage(l.id)} style={{ background: page === l.id ? 'var(--ink)' : 'transparent', color: page === l.id ? 'var(--paper)' : 'var(--mist)', border: 'none', borderRadius: 8, padding: '6px 16px', fontSize: 14, fontWeight: 500, transition: 'all 0.2s ease', cursor: 'pointer' }}>{l.label}</button>
          ))}
        </nav>
        <SearchBar setPage={setPage} />
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
          <NavIconBtn icon="♡" label="Wishlist" count={state.wish.length} onClick={() => setPage('wishlist')} />
          <NavIconBtn icon="◻" label="Cart" count={state.cart.length} onClick={() => setPage('cart')} />
          <button onClick={() => alert('Sign in coming soon!')} style={{ background: 'var(--ink)', color: 'var(--paper)', border: 'none', borderRadius: 8, padding: '8px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 12px rgba(10,10,15,0.2)' }}>Sign In</button>
        </div>
      </div>
    </header>
  );
}

function NavIconBtn({ icon, label, count, onClick }) {
  return (
    <button onClick={onClick} style={{ position: 'relative', background: 'transparent', border: '1.5px solid var(--fog)', borderRadius: 10, width: 42, height: 42, fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease', color: 'var(--ink)' }} title={label}>
      {icon}{count > 0 && <span style={{ position: 'absolute', top: -6, right: -6, background: 'var(--gold)', color: '#000', borderRadius: '50%', width: 18, height: 18, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 2s infinite' }}>{count}</span>}
    </button>
  );
}

// ============================================================
// SEARCH BAR
// ============================================================
function SearchBar({ setPage }) {
  const [q, setQ] = useState(''); const [focused, setFocused] = useState(false);
  const results = q.length > 1 ? booksData.filter(b => b.title.toLowerCase().includes(q.toLowerCase()) || b.author.toLowerCase().includes(q.toLowerCase())).slice(0, 4) : [];
  return (
    <div style={{ position: 'relative', flex: 1, maxWidth: 380 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: focused ? '#fff' : 'var(--cream)', border: `1.5px solid ${focused ? 'var(--gold)' : 'var(--fog)'}`, borderRadius: 10, padding: '8px 14px', transition: 'all 0.3s ease', boxShadow: focused ? '0 4px 20px rgba(201,168,76,0.2)' : 'none' }}>
        <span style={{ color: 'var(--mist)', fontSize: 16 }}>⌕</span>
        <input value={q} onChange={e => setQ(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 200)} placeholder="Search books, authors..." style={{ border: 'none', outline: 'none', background: 'transparent', flex: 1, fontSize: 14, color: 'var(--ink)' }} />
        {q && <button onClick={() => setQ('')} style={{ border: 'none', background: 'none', color: 'var(--mist)', cursor: 'pointer', fontSize: 16 }}>×</button>}
      </div>
      {focused && results.length > 0 && (
        <div style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0, background: '#fff', borderRadius: 12, boxShadow: '0 16px 40px rgba(10,10,15,0.15)', border: '1px solid var(--fog)', overflow: 'hidden', zIndex: 100 }}>
          {results.map(b => (
            <div key={b.id} onClick={() => { setQ(''); setPage('detail-' + b.id); }} style={{ display: 'flex', gap: 12, padding: '10px 14px', cursor: 'pointer', transition: 'background 0.2s', borderBottom: '1px solid var(--cream)' }} onMouseEnter={e => e.currentTarget.style.background = 'var(--cream)'} onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
              <img src={b.cover} alt={b.title} style={{ width: 32, height: 44, objectFit: 'cover', borderRadius: 3 }} />
              <div><div style={{ fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-display)' }}>{b.title}</div><div style={{ fontSize: 12, color: 'var(--mist)' }}>{b.author} · ${b.price}</div></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// HOME PAGE
// ============================================================
function HomePage({ setPage, setBookId }) {
  const bestsellers = booksData.filter(b => b.bestseller);
  const newReleases = booksData.slice(0, 4);
  const [heroBook, setHeroBook] = useState(booksData[2]);

  useEffect(() => { const interval = setInterval(() => { setHeroBook(prev => booksData[(booksData.indexOf(prev) + 1) % booksData.length]); }, 4000); return () => clearInterval(interval); }, []);

  return (
    <div className="page-enter">
      <section style={{ minHeight: '85vh', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: 60, padding: '60px 32px 80px', maxWidth: 1320, margin: '0 auto' }}>
        <div className="slide-right">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--cream)', border: '1px solid var(--fog)', borderRadius: 20, padding: '6px 14px', marginBottom: 28 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)', display: 'inline-block', animation: 'pulse 2s infinite' }} /><span style={{ fontSize: 12, fontWeight: 600, color: 'var(--mist)', letterSpacing: 1 }}>CURATED COLLECTION</span></div>
          <h1 className="hero-title" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(42px, 5vw, 80px)', lineHeight: 1.05, marginBottom: 24, letterSpacing: '-1px' }}>Where Stories<br /><span className="gold-text">Find Their</span><br />Readers</h1>
          <p style={{ fontSize: 18, color: 'var(--mist)', lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>Discover rare finds, bestsellers, and timeless classics. Every page is a new world waiting for you.</p>
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => setPage('books')} style={{ background: 'var(--ink)', color: 'var(--paper)', border: 'none', borderRadius: 12, padding: '14px 32px', fontSize: 15, fontWeight: 600, cursor: 'pointer', boxShadow: '0 8px 24px rgba(10,10,15,0.25)' }}>Browse All Books</button>
            <button onClick={() => setPage('fiction')} style={{ background: 'transparent', color: 'var(--ink)', border: '1.5px solid var(--fog)', borderRadius: 12, padding: '14px 28px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Browse Fiction</button>
          </div>
          <div style={{ display: 'flex', gap: 40, marginTop: 52, paddingTop: 40, borderTop: '1px solid var(--fog)' }}>{[['10K+', 'Books Available'], ['50K+', 'Happy Readers'], ['4.9', 'Average Rating']].map(([v, l]) => <div key={l}><div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>{v}</div><div style={{ fontSize: 13, color: 'var(--mist)', marginTop: 2 }}>{l}</div></div>)}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', perspective: 1000 }}>
          <div style={{ position: 'relative', width: 300 }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 300, height: 400, background: `radial-gradient(ellipse, ${heroBook.color}40 0%, transparent 70%)`, filter: 'blur(40px)', pointerEvents: 'none', transition: 'background 1s ease' }} />
            <div style={{ animation: 'float 4s ease-in-out infinite', transformStyle: 'preserve-3d' }}><img src={heroBook.cover} alt={heroBook.title} style={{ width: '100%', height: 420, objectFit: 'cover', borderRadius: '4px 16px 16px 4px', boxShadow: '-12px 12px 40px rgba(10,10,15,0.35), -4px 4px 12px rgba(10,10,15,0.2)', transition: 'all 0.8s ease' }} /></div>
            <div style={{ position: 'absolute', bottom: -20, right: -24, background: '#fff', borderRadius: 12, padding: '14px 18px', boxShadow: '0 12px 40px rgba(10,10,15,0.15)', border: '1px solid var(--fog)', minWidth: 180, transition: 'all 0.8s ease' }}><div style={{ fontSize: 12, color: 'var(--mist)', marginBottom: 4 }}>Featured Now</div><div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{heroBook.title}</div><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Stars rating={heroBook.rating} size={12} /><span style={{ fontWeight: 700 }}>${heroBook.price}</span></div></div>
          </div>
        </div>
      </section>
      <section style={{ padding: '0 32px 60px', maxWidth: 1320, margin: '0 auto' }}><div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>{[['Fiction', 'fiction', '#2d4a6b'], ['Non-Fiction', 'nonfiction', '#4a2d6b'], ['Science Fiction', 'scifi', '#1a4a3a'], ['Bestsellers', 'bestsellers', '#6b4a1a']].map(([l, p, c]) => <button key={l} onClick={() => setPage(p)} style={{ background: c, color: '#fff', border: 'none', borderRadius: 20, padding: '10px 22px', fontSize: 14, fontWeight: 600, cursor: 'pointer', boxShadow: `0 4px 16px ${c}40` }}>{l}</button>)}</div></section>
      <SectionGrid title="Bestsellers" subtitle="Loved by thousands of readers" books={bestsellers} setPage={setPage} setBookId={setBookId} />
      <SectionGrid title="New & Notable" subtitle="Fresh arrivals to your shelf" books={newReleases} setPage={setPage} setBookId={setBookId} />
      <section style={{ margin: '40px 32px 80px', maxWidth: 1320, marginLeft: 'auto', marginRight: 'auto', background: 'linear-gradient(135deg, var(--ink) 0%, #1a1a2e 100%)', borderRadius: 24, padding: '60px 60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40, boxShadow: '0 20px 60px rgba(10,10,15,0.2)' }}><div><h2 style={{ fontFamily: 'var(--font-display)', fontSize: 42, color: '#fff', marginBottom: 12 }}>Free shipping on orders<br /><span className="gold-text">over $35</span></h2><p style={{ color: '#888', fontSize: 16 }}>Plus easy 30-day returns on every order.</p></div><button onClick={() => setPage('books')} style={{ background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)', color: '#000', border: 'none', borderRadius: 12, padding: '16px 36px', fontSize: 15, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap', boxShadow: '0 8px 24px rgba(201,168,76,0.4)', flexShrink: 0 }}>Shop Now</button></section>
    </div>
  );
}

function SectionGrid({ title, subtitle, books, setPage, setBookId }) {
  return (
    <section style={{ padding: '0 32px 80px', maxWidth: 1320, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36 }}><div><h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, marginBottom: 6 }}>{title}</h2><p style={{ color: 'var(--mist)', fontSize: 15 }}>{subtitle}</p></div><button onClick={() => setPage('books')} style={{ background: 'transparent', color: 'var(--mist)', border: '1.5px solid var(--fog)', borderRadius: 8, padding: '8px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>View All →</button></div>
      <div className="books-grid-main" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 32 }}>{books.map((b, i) => <div key={b.id} style={{ animationDelay: `${i * 0.08}s` }} className="fade-up"><BookCard book={b} setPage={setPage} setBookId={setBookId} /></div>)}</div>
    </section>
  );
}

// ============================================================
// BOOKS LIST PAGE
// ============================================================
function BooksListPage({ filter, setPage, setBookId }) {
  const [sort, setSort] = useState(''); const [search, setSearch] = useState('');
  const categoryMap = { fiction: 'Fiction', nonfiction: 'Non-Fiction', scifi: 'Science Fiction' };
  let books = [...booksData];
  if (filter === 'bestsellers') books = books.filter(b => b.bestseller); else if (categoryMap[filter]) books = books.filter(b => b.category === categoryMap[filter]);
  if (search) books = books.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()));
  if (sort === 'price-asc') books.sort((a, b) => a.price - b.price); else if (sort === 'price-desc') books.sort((a, b) => b.price - a.price); else if (sort === 'rating') books.sort((a, b) => b.rating - a.rating); else if (sort === 'title') books.sort((a, b) => a.title.localeCompare(b.title));
  const title = filter === 'bestsellers' ? 'Bestsellers' : categoryMap[filter] || 'All Books';
  return (
    <div className="page-enter" style={{ maxWidth: 1320, margin: '0 auto', padding: '48px 32px 80px' }}>
      <div style={{ marginBottom: 40 }}><div style={{ fontSize: 12, color: 'var(--mist)', letterSpacing: 2, fontWeight: 600, marginBottom: 8 }}>COLLECTION</div><h1 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 700, marginBottom: 24 }}>{title}</h1>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search within collection..." style={{ padding: '10px 16px', border: '1.5px solid var(--fog)', borderRadius: 10, fontSize: 14, outline: 'none', flex: 1, maxWidth: 300, background: 'transparent' }} /><select value={sort} onChange={e => setSort(e.target.value)} style={{ padding: '10px 16px', border: '1.5px solid var(--fog)', borderRadius: 10, fontSize: 14, background: 'transparent', cursor: 'pointer', color: 'var(--ink)', outline: 'none' }}><option value="">Sort: Default</option><option value="title">Title A-Z</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="rating">Sort: Rating</option></select><span style={{ color: 'var(--mist)', fontSize: 14 }}>{books.length} books</span></div></div>
      {books.length === 0 ? <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--mist)' }}><div style={{ fontSize: 64 }}>?</div><h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28 }}>No books found</h3></div> : <div className="books-grid-main" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 32 }}>{books.map((b, i) => <div key={b.id} style={{ animationDelay: `${i * 0.06}s` }} className="fade-up"><BookCard book={b} setPage={setPage} setBookId={setBookId} /></div>)}</div>}
    </div>
  );
}

// ============================================================
// BOOK DETAIL PAGE
// ============================================================
function BookDetailPage({ bookId, setPage }) {
  const { state, dispatch } = useContext(StoreContext); const toast = useContext(ToastContext);
  const book = booksData.find(b => b.id === bookId);
  const wished = book ? state.wish.some(i => i.id === book.id) : false;
  const inCart = book ? state.cart.some(i => i.id === book.id) : false;
  const [tab, setTab] = useState('description');
  const related = booksData.filter(b => b.id !== bookId && b.category === book?.category).slice(0, 3);
  if (!book) return <div style={{ textAlign: 'center', padding: '100px 32px' }}><h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36 }}>Book not found</h2><button onClick={() => setPage('home')} style={{ marginTop: 20, padding: '12px 24px', background: 'var(--ink)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer' }}>Go Home</button></div>;
  const discount = Math.round((1 - book.price / book.originalPrice) * 100);
  return (
    <div className="page-enter" style={{ maxWidth: 1320, margin: '0 auto', padding: '48px 32px 80px' }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 40, fontSize: 13, color: 'var(--mist)' }}><span onClick={() => setPage('home')} style={{ cursor: 'pointer' }}>Home</span><span>/</span><span onClick={() => setPage('books')} style={{ cursor: 'pointer' }}>Books</span><span>/</span><span style={{ color: 'var(--ink)' }}>{book.title}</span></div>
      <div className="detail-layout" style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 72, marginBottom: 80 }}>
        <div style={{ position: 'relative' }}><div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: 300, height: 300, background: `radial-gradient(circle, ${book.color}60 0%, transparent 70%)`, filter: 'blur(50px)', pointerEvents: 'none' }} /><img src={book.cover} alt={book.title} style={{ width: '100%', height: 480, objectFit: 'cover', borderRadius: '4px 16px 16px 4px', boxShadow: '-16px 16px 48px rgba(10,10,15,0.3)', position: 'relative', zIndex: 1 }} />{book.bestseller && <div style={{ position: 'absolute', top: 20, left: -12, zIndex: 2, background: 'var(--gold)', color: '#000', padding: '8px 20px', fontWeight: 700, fontSize: 12, borderRadius: '0 4px 4px 0' }}>BESTSELLER</div>}</div>
        <div>
          <div style={{ marginBottom: 8 }}><span style={{ background: 'var(--cream)', border: '1px solid var(--fog)', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600, color: 'var(--mist)' }}>{book.category}</span></div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 700, lineHeight: 1.1, marginBottom: 8 }}>{book.title}</h1>
          <p style={{ fontSize: 20, color: 'var(--mist)', fontFamily: 'var(--font-display)', fontStyle: 'italic', marginBottom: 20 }}>by {book.author}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}><Stars rating={book.rating} size={20} /><span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}>{book.rating}</span><span style={{ color: 'var(--mist)', fontSize: 14 }}>({book.reviews.toLocaleString()} reviews)</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, padding: '20px', background: 'var(--cream)', borderRadius: 12 }}><span style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 700 }}>${book.price}</span><div><div style={{ color: 'var(--mist)', textDecoration: 'line-through', fontSize: 16 }}>${book.originalPrice}</div><div style={{ background: 'var(--rust)', color: '#fff', borderRadius: 6, padding: '2px 8px', fontSize: 12, fontWeight: 700, display: 'inline-block' }}>Save {discount}%</div></div></div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 32 }}>
            <button onClick={() => { dispatch({ type: 'ADD_CART', payload: book }); toast(`"${book.title}" added to cart`); }} style={{ flex: 1, padding: '14px 24px', background: inCart ? 'var(--sage)' : 'var(--ink)', color: '#fff', border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>{inCart ? '✓ Added to Cart' : 'Add to Cart'}</button>
            <button onClick={() => { dispatch({ type: 'TOGGLE_WISH', payload: book }); toast(wished ? 'Removed from wishlist' : 'Saved to wishlist', 'info'); }} style={{ padding: '14px 20px', borderRadius: 12, fontSize: 20, background: wished ? 'var(--rust)' : 'transparent', color: wished ? '#fff' : 'var(--ink)', border: `1.5px solid ${wished ? 'var(--rust)' : 'var(--fog)'}`, cursor: 'pointer' }}>{wished ? '♥' : '♡'}</button>
            <button onClick={() => { dispatch({ type: 'ADD_CART', payload: book }); setPage('cart'); }} style={{ padding: '14px 20px', background: 'var(--gold)', color: '#000', border: 'none', borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Buy Now</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 32 }}>{[['ISBN', book.isbn], ['Pages', book.pages], ['Published', book.published], ['Category', book.category]].map(([k, v]) => <div key={k} style={{ padding: '14px 16px', background: 'var(--cream)', borderRadius: 10, border: '1px solid var(--fog)' }}><div style={{ fontSize: 11, fontWeight: 700, color: 'var(--mist)', letterSpacing: 1, marginBottom: 4 }}>{k}</div><div style={{ fontSize: 14, fontWeight: 600 }}>{v}</div></div>)}</div>
          <div style={{ borderBottom: '2px solid var(--fog)', display: 'flex', marginBottom: 20 }}>{['description', 'details'].map(t => <button key={t} onClick={() => setTab(t)} style={{ background: 'none', border: 'none', padding: '10px 20px', fontSize: 14, fontWeight: 600, cursor: 'pointer', color: tab === t ? 'var(--ink)' : 'var(--mist)', borderBottom: tab === t ? '2px solid var(--ink)' : '2px solid transparent', marginBottom: -2, textTransform: 'capitalize' }}>{t}</button>)}</div>
          {tab === 'description' && <p style={{ color: '#555', lineHeight: 1.8, fontSize: 15 }}>{book.description}</p>}
          {tab === 'details' && <p style={{ color: '#555', lineHeight: 1.8, fontSize: 15 }}>A highly-rated {book.category} book by {book.author}, published on {book.published}. {book.pages} pages.</p>}
        </div>
      </div>
      {related.length > 0 && <div><h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, marginBottom: 28 }}>You Might Also Like</h2><div className="books-grid-main" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 32 }}>{related.map(b => <BookCard key={b.id} book={b} setPage={setPage} setBookId={() => {}} />)}</div></div>}
    </div>
  );
}

// ============================================================
// CART PAGE
// ============================================================
function CartPage({ setPage }) {
  const { state, dispatch } = useContext(StoreContext); const toast = useContext(ToastContext); const { cart } = state;
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0); const shipping = subtotal > 35 ? 0 : 4.99; const tax = subtotal * 0.08; const total = subtotal + shipping + tax;
  return (
    <div className="page-enter" style={{ maxWidth: 1320, margin: '0 auto', padding: '48px 32px 80px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 700, marginBottom: 40 }}>Shopping Cart{cart.length > 0 && <span style={{ fontSize: 24, color: 'var(--mist)', fontWeight: 400, marginLeft: 16 }}>({cart.length} items)</span>}</h1>
      {cart.length === 0 ? <div style={{ textAlign: 'center', padding: '80px 0', background: 'var(--cream)', borderRadius: 20 }}><div style={{ fontSize: 72, marginBottom: 20 }}>□</div><h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, marginBottom: 12 }}>Your cart is empty</h2><p style={{ color: 'var(--mist)', marginBottom: 28 }}>Add some books!</p><button onClick={() => setPage('books')} style={{ background: 'var(--ink)', color: '#fff', border: 'none', borderRadius: 12, padding: '14px 32px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Browse Books</button></div> :
        <div className="cart-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>{cart.map(item => (
            <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '90px 1fr auto', gap: 20, background: '#fff', border: '1px solid var(--fog)', borderRadius: 16, padding: 20, alignItems: 'center' }}>
              <img src={item.cover} alt={item.title} style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 8 }} />
              <div><h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 4 }}>{item.title}</h3><p style={{ color: 'var(--mist)', fontSize: 14, marginBottom: 12 }}>by {item.author}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--fog)', borderRadius: 8, overflow: 'hidden' }}><button onClick={() => { if (item.qty === 1) dispatch({ type: 'REMOVE_CART', payload: item.id }); else dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty - 1 } }); }} style={{ padding: '6px 12px', background: 'var(--cream)', border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>−</button><span style={{ padding: '6px 14px', fontWeight: 700, minWidth: 36, textAlign: 'center' }}>{item.qty}</span><button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty + 1 } })} style={{ padding: '6px 12px', background: 'var(--cream)', border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>+</button></div>
                  <button onClick={() => { dispatch({ type: 'REMOVE_CART', payload: item.id }); toast('Item removed', 'info'); }} style={{ background: 'none', border: 'none', color: 'var(--mist)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Remove</button>
                </div></div>
              <div style={{ textAlign: 'right' }}><div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700 }}>${(item.price * item.qty).toFixed(2)}</div><div style={{ color: 'var(--mist)', fontSize: 13 }}>${item.price} ea.</div></div>
            </div>))}</div>
          <div style={{ background: '#fff', border: '1px solid var(--fog)', borderRadius: 16, padding: 28, position: 'sticky', top: 100 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 24, paddingBottom: 16, borderBottom: '2px solid var(--cream)' }}>Order Summary</h2>
            {[['Subtotal', `$${subtotal.toFixed(2)}`], ['Shipping', shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`], ['Tax (8%)', `$${tax.toFixed(2)}`]].map(([k, v]) => <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 15 }}><span style={{ color: 'var(--mist)' }}>{k}</span><span style={{ fontWeight: 600, color: v === 'FREE' ? 'var(--sage)' : 'var(--ink)' }}>{v}</span></div>)}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderTop: '2px solid var(--cream)', marginTop: 8, marginBottom: 24 }}><span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700 }}>Total</span><span style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>${total.toFixed(2)}</span></div>
            <button onClick={() => alert('Checkout coming soon!')} style={{ width: '100%', padding: '16px', borderRadius: 12, background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)', color: '#000', border: 'none', fontSize: 16, fontWeight: 700, cursor: 'pointer', marginBottom: 12 }}>Proceed to Checkout</button>
            <button onClick={() => { dispatch({ type: 'CLEAR_CART' }); toast('Cart cleared', 'info'); }} style={{ width: '100%', padding: '12px', background: 'none', border: '1.5px solid var(--fog)', borderRadius: 10, color: 'var(--mist)', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Clear Cart</button>
            {subtotal < 35 && <p style={{ color: 'var(--sage)', fontSize: 13, marginTop: 12, textAlign: 'center' }}>Add ${(35 - subtotal).toFixed(2)} more for free shipping!</p>}
          </div>
        </div>}
    </div>
  );
}

// ============================================================
// WISHLIST PAGE
// ============================================================
function WishlistPage({ setPage, setBookId }) {
  const { state } = useContext(StoreContext);
  return (
    <div className="page-enter" style={{ maxWidth: 1320, margin: '0 auto', padding: '48px 32px 80px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 700, marginBottom: 40 }}>My Wishlist</h1>
      {state.wish.length === 0 ? <div style={{ textAlign: 'center', padding: '80px 0', background: 'var(--cream)', borderRadius: 20 }}><div style={{ fontSize: 72, marginBottom: 20 }}>♡</div><h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, marginBottom: 12 }}>Your wishlist is empty</h2><p style={{ color: 'var(--mist)', marginBottom: 28 }}>Heart any book to save it!</p><button onClick={() => setPage('books')} style={{ background: 'var(--ink)', color: '#fff', border: 'none', borderRadius: 12, padding: '14px 32px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Browse Books</button></div> :
        <div className="books-grid-main" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 32 }}>{state.wish.map(b => <BookCard key={b.id} book={b} setPage={setPage} setBookId={setBookId} />)}</div>}
    </div>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer({ setPage }) {
  return (
    <footer style={{ background: 'var(--ink)', color: '#fff', padding: '64px 32px 32px' }}><div style={{ maxWidth: 1320, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>
        <div><div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, marginBottom: 16 }}>Book<span className="gold-text">Haven</span></div><p style={{ color: '#888', lineHeight: 1.7, fontSize: 14 }}>Your premier destination for literary discovery.</p></div>
        {[{ title: 'Explore', links: [['All Books', 'books'], ['Fiction', 'fiction'], ['Non-Fiction', 'nonfiction'], ['Bestsellers', 'bestsellers']] }, { title: 'Account', links: [['Wishlist', 'wishlist'], ['Cart', 'cart']] }].map(col => <div key={col.title}><h4 style={{ color: 'var(--gold)', fontSize: 12, fontWeight: 700, letterSpacing: 2, marginBottom: 16 }}>{col.title}</h4>{col.links.map(([l, p]) => <div key={l} onClick={() => setPage(p)} style={{ color: '#888', fontSize: 14, marginBottom: 10, cursor: 'pointer' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#888'}>{l}</div>)}</div>)}
        <div><h4 style={{ color: 'var(--gold)', fontSize: 12, fontWeight: 700, letterSpacing: 2, marginBottom: 16 }}>CONTACT</h4><p style={{ color: '#888', fontSize: 14, lineHeight: 2 }}>support@bookhaven.com<br />1-800-BOOKS</p></div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}><p style={{ color: '#555', fontSize: 13 }}>© 2025 BookHaven</p></div>
    </div></footer>
  );
}

// ============================================================
// APP ROOT
// ============================================================
export default function App() {
  const [page, setPage] = useState('home'); const [bookId, setBookId] = useState(null);
  const [storeState, dispatch] = useReducer(reducer, { cart: JSON.parse(localStorage.getItem('bh_cart') || '[]'), wish: JSON.parse(localStorage.getItem('bh_wish') || '[]') });
  useEffect(() => { localStorage.setItem('bh_cart', JSON.stringify(storeState.cart)); }, [storeState.cart]);
  useEffect(() => { localStorage.setItem('bh_wish', JSON.stringify(storeState.wish)); }, [storeState.wish]);
  const handleSetPage = (p) => { if (p.startsWith('detail-')) { const id = parseInt(p.replace('detail-', '')); setBookId(id); setPage('detail'); } else setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const handleSetBookId = (id) => { setBookId(id); setPage('detail'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const renderPage = () => { const listPages = ['books', 'fiction', 'nonfiction', 'scifi', 'bestsellers']; if (listPages.includes(page)) return <BooksListPage filter={page === 'books' ? '' : page} setPage={handleSetPage} setBookId={handleSetBookId} />; switch (page) { case 'home': return <HomePage setPage={handleSetPage} setBookId={handleSetBookId} />; case 'detail': return <BookDetailPage bookId={bookId} setPage={handleSetPage} />; case 'cart': return <CartPage setPage={handleSetPage} />; case 'wishlist': return <WishlistPage setPage={handleSetPage} setBookId={handleSetBookId} />; default: return <HomePage setPage={handleSetPage} setBookId={handleSetBookId} />; } };
  return (
    <StoreContext.Provider value={{ state: storeState, dispatch }}>
      <ToastProvider><GlobalStyles />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}><Navbar page={page} setPage={handleSetPage} /><main style={{ flex: 1 }}>{renderPage()}</main><Footer setPage={handleSetPage} /></div>
      </ToastProvider>
    </StoreContext.Provider>
  );
}