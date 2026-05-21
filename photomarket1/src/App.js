import { useState, useEffect, useRef } from "react";

// ============================================================
// PHOTOGRAPHERS DATA
// ============================================================
const photographers = [
  {
    id: 1,
    name: "Ava Smith",
    role: "Portrait Photographer",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    rating: 4.9,
    followers: "12.5K",
    location: "New York, USA",
    premium: true,
    photos: "347",
    experience: "12",
    bio: "Award-winning portrait artist capturing the soul behind every face. 12 years of experience across editorial, commercial, and fine-art photography.",
    equipment: "Canon EOS R5, Profoto B10, Broncolor Siros"
  },
  {
    id: 2,
    name: "John Carter",
    role: "Wedding Photographer",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    rating: 4.7,
    followers: "8.2K",
    location: "Los Angeles, USA",
    premium: true,
    photos: "256",
    experience: "8",
    bio: "Storytelling wedding photographer. Every ceremony deserves to be remembered with artistry and emotion.",
    equipment: "Sony A7 IV, Zeiss Lenses, DJI Mini 3 Pro"
  },
  {
    id: 3,
    name: "Liam Brown",
    role: "Street Photographer",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    rating: 4.8,
    followers: "15.1K",
    location: "Chicago, USA",
    premium: false,
    photos: "523",
    experience: "15",
    bio: "Street poet with a camera. Finding extraordinary moments in ordinary city life since 2009.",
    equipment: "Leica M10-R, Fujifilm X100V, iPhone 15 Pro"
  },
  {
    id: 4,
    name: "Sarah Wilson",
    role: "Landscape Photographer",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    rating: 4.6,
    followers: "6.8K",
    location: "Seattle, USA",
    premium: false,
    photos: "189",
    experience: "6",
    bio: "Nature is my studio. I chase golden light and silent mountain mornings across the American West.",
    equipment: "Nikon Z9, DJI Mavic 3 Pro, Lee Filters"
  }
];

const products = [
  {
    id: 1,
    title: "Golden Hour Magic",
    price: 49,
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
    likes: 234,
    category: "Landscape",
    photographer: "Sarah Wilson",
    description: "A breathtaking golden hour shot over mountain ridges."
  },
  {
    id: 2,
    title: "City Lights Symphony",
    price: 79,
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600",
    likes: 187,
    category: "Street",
    photographer: "Liam Brown",
    description: "The electric pulse of a city at midnight."
  },
  {
    id: 3,
    title: "Portrait Perfection",
    price: 59,
    img: "https://images.unsplash.com/photo-1517309230475-6736d926b865?w=600",
    likes: 312,
    category: "Portrait",
    photographer: "Ava Smith",
    description: "Studio portrait with dramatic rembrandt lighting."
  },
  {
    id: 4,
    title: "Wedding Dreams",
    price: 89,
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600",
    likes: 156,
    category: "Wedding",
    photographer: "John Carter",
    description: "The first kiss — timeless and tender."
  },
  {
    id: 5,
    title: "Abstract Geometry",
    price: 69,
    img: "https://images.unsplash.com/photo-1536526968766-481e7fcac6c3?w=600",
    likes: 98,
    category: "Abstract",
    photographer: "Ava Smith",
    description: "Bold shapes and contrasting tones push perception."
  },
  {
    id: 6,
    title: "Mountain Vista",
    price: 99,
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600",
    likes: 267,
    category: "Landscape",
    photographer: "Sarah Wilson",
    description: "Epic sunrise over an alpine wilderness."
  },
  {
    id: 7,
    title: "Urban Shadows",
    price: 55,
    img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600",
    likes: 143,
    category: "Street",
    photographer: "Liam Brown",
    description: "Shadows and structure in the downtown canyon."
  },
  {
    id: 8,
    title: "Bridal Veil",
    price: 75,
    img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600",
    likes: 201,
    category: "Wedding",
    photographer: "John Carter",
    description: "Ethereal light through silk — pure bridal magic."
  }
];

const categories = [
  { id: "all", label: "All", icon: "Grid3x3" },
  { id: "landscape", label: "Landscape", icon: "Mountain" },
  { id: "portrait", label: "Portrait", icon: "User" },
  { id: "street", label: "Street", icon: "Building" },
  { id: "wedding", label: "Wedding", icon: "Heart" },
  { id: "abstract", label: "Abstract", icon: "Sparkles" }
];

// ============================================================
// PHOTOGRAPHER MODAL
// ============================================================
function PhotographerModal({ photographer, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "rgba(0,0,0,0.75)",
      backdropFilter: "blur(8px)",
      zIndex: 3000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      animation: "fadeIn 0.25s ease"
    }} onClick={onClose}>
      <div style={{
        background: "linear-gradient(145deg, #0f1117 0%, #1a1f2e 100%)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "24px",
        width: "100%",
        maxWidth: "620px",
        maxHeight: "90vh",
        overflow: "auto",
        position: "relative",
        boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
        animation: "slideUp 0.3s cubic-bezier(0.34,1.56,0.64,1)"
      }} onClick={e => e.stopPropagation()}>
        {/* Header Banner */}
        <div style={{
          background: `linear-gradient(135deg, #c8a96e 0%, #a07840 100%)`,
          padding: "30px 30px 60px",
          position: "relative",
          borderRadius: "24px 24px 0 0"
        }}>
          <button onClick={onClose} style={{
            position: "absolute", top: "16px", right: "16px",
            background: "rgba(0,0,0,0.3)", border: "none",
            borderRadius: "50%", width: "36px", height: "36px",
            color: "white", cursor: "pointer", fontSize: "18px",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>x</button>
          {photographer.premium && (
            <span style={{
              background: "rgba(0,0,0,0.3)", color: "#FFD700",
              padding: "4px 12px", borderRadius: "20px",
              fontSize: "11px", fontWeight: "800", letterSpacing: "2px"
            }}>PRO VERIFIED</span>
          )}
        </div>

        {/* Avatar */}
        <div style={{ padding: "0 30px", position: "relative" }}>
          <div style={{
            marginTop: "-50px",
            width: "100px", height: "100px",
            borderRadius: "50%",
            border: "4px solid #c8a96e",
            overflow: "hidden",
            boxShadow: "0 8px 30px rgba(0,0,0,0.4)"
          }}>
            <img src={photographer.img} alt={photographer.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: "16px 30px 30px" }}>
          <h2 style={{ margin: "0 0 4px", color: "#fff", fontSize: "24px", fontFamily: "'Playfair Display', serif" }}>{photographer.name}</h2>
          <p style={{ margin: "0 0 20px", color: "#c8a96e", fontWeight: "600", fontSize: "14px" }}>{photographer.role} · {photographer.location}</p>

          {/* Stats */}
          <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
            {[
              { label: "Followers", value: photographer.followers },
              { label: "Photos", value: photographer.photos },
              { label: "Rating", value: photographer.rating + "/5" },
              { label: "Experience", value: photographer.experience + "yrs" }
            ].map(stat => (
              <div key={stat.label} style={{
                flex: 1, background: "rgba(255,255,255,0.05)",
                borderRadius: "12px", padding: "14px 10px",
                textAlign: "center", border: "1px solid rgba(255,255,255,0.07)"
              }}>
                <div style={{ color: "#c8a96e", fontWeight: "800", fontSize: "16px" }}>{stat.value}</div>
                <div style={{ color: "#888", fontSize: "11px", marginTop: "2px" }}>{stat.label}</div>
              </div>
            ))}
          </div>

          <p style={{ color: "#aaa", lineHeight: "1.7", marginBottom: "20px", fontSize: "14px" }}>{photographer.bio}</p>

          <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: "12px", padding: "14px 16px", marginBottom: "24px" }}>
            <div style={{ color: "#c8a96e", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", marginBottom: "6px" }}>EQUIPMENT</div>
            <div style={{ color: "#ccc", fontSize: "14px" }}>{photographer.equipment}</div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => alert(`Following ${photographer.name}!`)} style={{
              flex: 1, padding: "12px",
              background: "linear-gradient(135deg, #c8a96e, #a07840)",
              border: "none", borderRadius: "10px",
              color: "white", fontWeight: "700", cursor: "pointer", fontSize: "14px"
            }}>Follow</button>
            <button onClick={() => alert(`Messaging ${photographer.name}`)} style={{
              flex: 1, padding: "12px",
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)", borderRadius: "10px",
              color: "white", fontWeight: "700", cursor: "pointer", fontSize: "14px"
            }}>Message</button>
            <button onClick={() => alert(`Opening portfolio...`)} style={{
              flex: 1, padding: "12px",
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)", borderRadius: "10px",
              color: "white", fontWeight: "700", cursor: "pointer", fontSize: "14px"
            }}>Portfolio</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// CART SIDEBAR
// ============================================================
function CartSidebar({ cart, onRemove, onClear, onClose }) {
  const total = cart.reduce((s, i) => s + i.price, 0);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 2500,
      display: "flex", justifyContent: "flex-end"
    }}>
      <div style={{ flex: 1, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} onClick={onClose} />
      <div style={{
        width: "380px",
        background: "linear-gradient(160deg, #0f1117 0%, #1a1f2e 100%)",
        borderLeft: "1px solid rgba(255,255,255,0.06)",
        display: "flex", flexDirection: "column",
        animation: "slideInRight 0.3s cubic-bezier(0.34,1.56,0.64,1)"
      }}>
        {/* Header */}
        <div style={{
          padding: "24px", borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
          <div>
            <div style={{ color: "#fff", fontSize: "20px", fontFamily: "'Playfair Display', serif", fontWeight: "700" }}>Your Cart</div>
            <div style={{ color: "#888", fontSize: "13px", marginTop: "2px" }}>{cart.length} item{cart.length !== 1 ? "s" : ""}</div>
          </div>
          <button onClick={onClose} style={{
            background: "rgba(255,255,255,0.07)", border: "none", borderRadius: "50%",
            width: "36px", height: "36px", color: "#fff", cursor: "pointer", fontSize: "18px"
          }}>x</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflow: "auto", padding: "16px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "#555" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>...</div>
              <div style={{ fontSize: "16px" }}>Your cart is empty</div>
              <div style={{ fontSize: "13px", marginTop: "8px" }}>Discover stunning photos and add them here</div>
            </div>
          ) : (
            cart.map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: "12px", alignItems: "center",
                padding: "12px", borderRadius: "12px", marginBottom: "8px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.06)"
              }}>
                <img src={item.img} alt={item.title} style={{
                  width: "52px", height: "52px", borderRadius: "8px", objectFit: "cover"
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#fff", fontWeight: "600", fontSize: "13px" }}>{item.title}</div>
                  <div style={{ color: "#888", fontSize: "12px" }}>{item.photographer}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: "#c8a96e", fontWeight: "800", fontSize: "15px" }}>${item.price}</div>
                  <button onClick={() => onRemove(i)} style={{
                    background: "none", border: "none", color: "#555",
                    cursor: "pointer", fontSize: "12px", marginTop: "2px"
                  }}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "20px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
              <span style={{ color: "#aaa" }}>Total</span>
              <span style={{ color: "#fff", fontSize: "22px", fontWeight: "800", fontFamily: "'Playfair Display', serif" }}>${total}</span>
            </div>
            <button onClick={() => alert("Proceeding to checkout!")} style={{
              width: "100%", padding: "14px",
              background: "linear-gradient(135deg, #c8a96e 0%, #a07840 100%)",
              border: "none", borderRadius: "12px",
              color: "white", fontWeight: "800", cursor: "pointer",
              fontSize: "15px", letterSpacing: "0.5px",
              boxShadow: "0 8px 24px rgba(200,169,110,0.3)"
            }}>Checkout Now</button>
            <button onClick={onClear} style={{
              width: "100%", padding: "10px", marginTop: "8px",
              background: "none", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "10px", color: "#666", cursor: "pointer", fontSize: "13px"
            }}>Clear Cart</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// PRODUCT CARD
// ============================================================
function ProductCard({ product, onAdd }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(product.likes);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#13171f",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "18px", overflow: "hidden",
        transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease",
        transform: hovered ? "translateY(-10px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered ? "0 30px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,169,110,0.15)" : "0 4px 20px rgba(0,0,0,0.2)",
        cursor: "pointer"
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
        <img src={product.img} alt={product.title} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.6s ease",
          transform: hovered ? "scale(1.08)" : "scale(1)"
        }} />

        {/* Category pill */}
        <div style={{
          position: "absolute", top: "12px", left: "12px",
          background: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)",
          color: "#c8a96e", padding: "4px 10px", borderRadius: "20px",
          fontSize: "11px", fontWeight: "700", letterSpacing: "1px"
        }}>{product.category.toUpperCase()}</div>

        {/* Hover overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
          display: "flex", flexDirection: "column",
          justifyContent: "flex-end", padding: "16px"
        }}>
          <div style={{ color: "#bbb", fontSize: "12px", marginBottom: "6px" }}>{product.description}</div>
          <div style={{ color: "#888", fontSize: "11px" }}>by {product.photographer}</div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
          <div>
            <div style={{ color: "#fff", fontWeight: "700", fontSize: "15px", fontFamily: "'Playfair Display', serif" }}>{product.title}</div>
            <div style={{ color: "#555", fontSize: "12px", marginTop: "2px" }}>by {product.photographer}</div>
          </div>
          <div style={{
            color: "#c8a96e", fontWeight: "900", fontSize: "20px",
            fontFamily: "'Playfair Display', serif"
          }}>${product.price}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={() => { setLiked(!liked); setLikes(liked ? likes - 1 : likes + 1); }} style={{
            background: liked ? "rgba(255,60,60,0.12)" : "rgba(255,255,255,0.04)",
            border: liked ? "1px solid rgba(255,60,60,0.3)" : "1px solid rgba(255,255,255,0.06)",
            borderRadius: "8px", padding: "6px 12px",
            color: liked ? "#ff5555" : "#666",
            cursor: "pointer", fontSize: "13px", fontWeight: "600",
            transition: "all 0.2s ease",
            display: "flex", alignItems: "center", gap: "5px"
          }}>
            <span style={{ fontSize: "14px" }}>{liked ? "v" : "^"}</span> {likes}
          </button>

          <button onClick={() => onAdd(product)} style={{
            background: "linear-gradient(135deg, #c8a96e 0%, #a07840 100%)",
            border: "none", borderRadius: "8px",
            padding: "8px 18px", color: "white",
            fontWeight: "700", cursor: "pointer", fontSize: "13px",
            transition: "all 0.2s ease",
            boxShadow: "0 4px 12px rgba(200,169,110,0.25)"
          }}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PHOTOGRAPHER CARD
// ============================================================
function PhotographerCard({ photographer, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        background: "#13171f",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "18px", overflow: "hidden",
        transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease",
        transform: hovered ? "translateY(-10px)" : "translateY(0)",
        boxShadow: hovered ? "0 30px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,169,110,0.2)" : "0 4px 20px rgba(0,0,0,0.2)",
        cursor: "pointer"
      }}
    >
      <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
        <img src={photographer.img} alt={photographer.name} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.6s ease",
          transform: hovered ? "scale(1.06)" : "scale(1)"
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 70%)"
        }} />
        {photographer.premium && (
          <div style={{
            position: "absolute", top: "12px", right: "12px",
            background: "linear-gradient(135deg, #c8a96e, #a07840)",
            color: "white", padding: "3px 10px", borderRadius: "20px",
            fontSize: "10px", fontWeight: "800", letterSpacing: "1.5px"
          }}>PRO</div>
        )}
        <div style={{
          position: "absolute", bottom: "10px", left: "12px",
          color: "#ddd", fontSize: "11px"
        }}>{photographer.location}</div>
      </div>

      <div style={{ padding: "16px" }}>
        <div style={{ color: "#fff", fontSize: "17px", fontWeight: "700", fontFamily: "'Playfair Display', serif" }}>{photographer.name}</div>
        <div style={{ color: "#c8a96e", fontSize: "12px", marginBottom: "12px" }}>{photographer.role}</div>

        <div style={{ display: "flex", gap: "10px", marginBottom: "14px" }}>
          {[
            { v: photographer.followers, l: "Followers" },
            { v: photographer.photos, l: "Photos" },
            { v: photographer.rating, l: "Rating" }
          ].map(s => (
            <div key={s.l} style={{ flex: 1, textAlign: "center", background: "rgba(255,255,255,0.04)", borderRadius: "8px", padding: "8px 4px" }}>
              <div style={{ color: "#fff", fontWeight: "700", fontSize: "13px" }}>{s.v}</div>
              <div style={{ color: "#666", fontSize: "10px" }}>{s.l}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={e => { e.stopPropagation(); alert(`Following ${photographer.name}!`); }} style={{
            flex: 1, padding: "8px",
            background: "linear-gradient(135deg, #c8a96e, #a07840)",
            border: "none", borderRadius: "8px",
            color: "white", fontWeight: "700", cursor: "pointer", fontSize: "12px"
          }}>Follow</button>
          <button onClick={e => { e.stopPropagation(); onClick(); }} style={{
            flex: 1, padding: "8px",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px",
            color: "#aaa", fontWeight: "600", cursor: "pointer", fontSize: "12px"
          }}>Profile</button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPhotographer, setSelectedPhotographer] = useState(null);
  const [toast, setToast] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (item) => {
    setCart(c => [...c, item]);
    showToast(`"${item.title}" added to cart`);
  };

  const removeFromCart = (i) => setCart(c => c.filter((_, idx) => idx !== i));

  const filteredProducts = products.filter(p => {
    const matchCat = activeCategory === "all" || p.category.toLowerCase() === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        p.photographer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  const navItems = [
    { id: "home", label: "Home" },
    { id: "explore", label: "Explore" },
    { id: "photographers", label: "Photographers" },
    { id: "prints", label: "Prints" },
    { id: "pricing", label: "Pricing" }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0b0d12",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      color: "#fff"
    }}>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: "20px", left: "50%",
          transform: "translateX(-50%)",
          background: "linear-gradient(135deg, #1a1f2e, #252b3b)",
          border: "1px solid rgba(200,169,110,0.3)",
          borderRadius: "12px", padding: "12px 24px",
          color: "#fff", fontWeight: "600", fontSize: "14px",
          zIndex: 9999, boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          display: "flex", alignItems: "center", gap: "10px",
          animation: "toastIn 0.3s ease"
        }}>
          <span style={{ color: "#c8a96e", fontSize: "16px" }}>+</span>
          {toast}
        </div>
      )}

      {/* Modals */}
      {selectedPhotographer && (
        <PhotographerModal photographer={selectedPhotographer} onClose={() => setSelectedPhotographer(null)} />
      )}
      {showCart && (
        <CartSidebar
          cart={cart}
          onRemove={removeFromCart}
          onClear={() => setCart([])}
          onClose={() => setShowCart(false)}
        />
      )}

      {/* NAVBAR */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 1000,
        background: scrolled ? "rgba(11,13,18,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        transition: "all 0.4s ease",
        padding: "0 40px"
      }}>
        <div style={{
          maxWidth: "1280px", margin: "0 auto",
          display: "flex", alignItems: "center",
          justifyContent: "space-between", height: "68px"
        }}>
          {/* Logo */}
          <div onClick={() => setActiveTab("home")} style={{
            cursor: "pointer", display: "flex", alignItems: "center", gap: "10px"
          }}>
            <div style={{
              width: "36px", height: "36px",
              background: "linear-gradient(135deg, #c8a96e, #a07840)",
              borderRadius: "10px",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "18px", fontWeight: "900", color: "white",
              fontFamily: "'Playfair Display', serif"
            }}>P</div>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "22px", fontWeight: "800", color: "#fff"
            }}>PhotoMarket</span>
          </div>

          {/* Nav links */}
          <div style={{ display: "flex", gap: "4px" }}>
            {navItems.map(item => (
              <button key={item.id} onClick={() => setActiveTab(item.id)} style={{
                background: activeTab === item.id ? "rgba(200,169,110,0.12)" : "transparent",
                border: activeTab === item.id ? "1px solid rgba(200,169,110,0.2)" : "1px solid transparent",
                borderRadius: "8px", padding: "8px 16px",
                color: activeTab === item.id ? "#c8a96e" : "#888",
                fontWeight: "600", fontSize: "14px", cursor: "pointer",
                transition: "all 0.2s ease"
              }}>{item.label}</button>
            ))}
          </div>

          {/* Right */}
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button onClick={() => alert("Upload your photos!")} style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "8px", padding: "8px 16px",
              color: "#aaa", fontWeight: "600", cursor: "pointer", fontSize: "14px"
            }}>Upload</button>
            <button onClick={() => alert("Sign in!")} style={{
              background: "linear-gradient(135deg, #c8a96e 0%, #a07840 100%)",
              border: "none", borderRadius: "8px",
              padding: "8px 20px", color: "white",
              fontWeight: "700", cursor: "pointer", fontSize: "14px"
            }}>Sign In</button>
            <button onClick={() => setShowCart(true)} style={{
              position: "relative",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "10px", width: "42px", height: "42px",
              color: "#fff", cursor: "pointer", fontSize: "18px",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              {/* Cart icon via text */}
              <span style={{ fontSize: "16px" }}>[o]</span>
              {cart.length > 0 && (
                <div style={{
                  position: "absolute", top: "-4px", right: "-4px",
                  background: "#c8a96e", borderRadius: "50%",
                  width: "18px", height: "18px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "10px", fontWeight: "800", color: "#000"
                }}>{cart.length}</div>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px 80px" }}>

        {/* HOME */}
        {activeTab === "home" && (
          <>
            {/* Hero */}
            <div style={{
              textAlign: "center", padding: "80px 20px 60px",
              position: "relative"
            }}>
              <div style={{
                display: "inline-block",
                background: "rgba(200,169,110,0.1)",
                border: "1px solid rgba(200,169,110,0.25)",
                borderRadius: "20px", padding: "6px 16px",
                color: "#c8a96e", fontSize: "12px", fontWeight: "700",
                letterSpacing: "2px", marginBottom: "24px"
              }}>DISCOVER WORLD-CLASS PHOTOGRAPHY</div>

              <h1 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(36px, 6vw, 72px)",
                fontWeight: "800", lineHeight: "1.1",
                margin: "0 0 20px",
                background: "linear-gradient(135deg, #fff 40%, #c8a96e 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                Where Art Meets<br />the Market
              </h1>

              <p style={{
                color: "#666", fontSize: "18px", maxWidth: "520px",
                margin: "0 auto 36px", lineHeight: "1.7"
              }}>
                License stunning photography from the world's most talented artists. Prints, digital licenses, and exclusive collections.
              </p>

              <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => setActiveTab("explore")} style={{
                  background: "linear-gradient(135deg, #c8a96e 0%, #a07840 100%)",
                  border: "none", borderRadius: "12px",
                  padding: "14px 32px", color: "white",
                  fontWeight: "700", cursor: "pointer", fontSize: "15px",
                  boxShadow: "0 8px 24px rgba(200,169,110,0.3)"
                }}>Explore Photos</button>
                <button onClick={() => setActiveTab("photographers")} style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px", padding: "14px 32px",
                  color: "#fff", fontWeight: "700", cursor: "pointer", fontSize: "15px"
                }}>Meet Photographers</button>
              </div>
            </div>

            {/* Stats Bar */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
              gap: "16px", marginBottom: "60px"
            }}>
              {[
                { label: "Active Photographers", value: "2,400+" },
                { label: "Photos Licensed", value: "98K+" },
                { label: "Countries", value: "142" },
                { label: "Avg. Rating", value: "4.9" }
              ].map(s => (
                <div key={s.label} style={{
                  background: "#13171f",
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: "16px", padding: "22px 20px",
                  textAlign: "center"
                }}>
                  <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "28px", fontWeight: "800", color: "#c8a96e"
                  }}>{s.value}</div>
                  <div style={{ color: "#555", fontSize: "13px", marginTop: "4px" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Top Photographers */}
            <div style={{ marginBottom: "60px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <div>
                  <div style={{ color: "#c8a96e", fontSize: "11px", fontWeight: "700", letterSpacing: "2px", marginBottom: "6px" }}>OUR ARTISTS</div>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", margin: "0", color: "#fff" }}>Top Photographers</h2>
                </div>
                <button onClick={() => setActiveTab("photographers")} style={{
                  background: "rgba(200,169,110,0.08)",
                  border: "1px solid rgba(200,169,110,0.2)",
                  borderRadius: "8px", padding: "8px 16px",
                  color: "#c8a96e", fontWeight: "600", cursor: "pointer", fontSize: "13px"
                }}>View All</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
                {photographers.map(p => (
                  <PhotographerCard key={p.id} photographer={p} onClick={() => setSelectedPhotographer(p)} />
                ))}
              </div>
            </div>

            {/* Featured Photos */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <div>
                  <div style={{ color: "#c8a96e", fontSize: "11px", fontWeight: "700", letterSpacing: "2px", marginBottom: "6px" }}>FEATURED WORKS</div>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", margin: "0", color: "#fff" }}>Premium Prints</h2>
                </div>
                <button onClick={() => setActiveTab("prints")} style={{
                  background: "rgba(200,169,110,0.08)",
                  border: "1px solid rgba(200,169,110,0.2)",
                  borderRadius: "8px", padding: "8px 16px",
                  color: "#c8a96e", fontWeight: "600", cursor: "pointer", fontSize: "13px"
                }}>View All</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
                {products.slice(0, 4).map(p => (
                  <ProductCard key={p.id} product={p} onAdd={addToCart} />
                ))}
              </div>
            </div>
          </>
        )}

        {/* EXPLORE */}
        {activeTab === "explore" && (
          <div style={{ paddingTop: "40px" }}>
            <div style={{ marginBottom: "36px" }}>
              <div style={{ color: "#c8a96e", fontSize: "11px", fontWeight: "700", letterSpacing: "2px", marginBottom: "8px" }}>EXPLORE</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", margin: "0 0 24px", color: "#fff" }}>Discover Photos</h2>

              {/* Search */}
              <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
                <input
                  type="text"
                  placeholder="Search photos, photographers..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{
                    flex: 1, padding: "12px 20px",
                    background: "#13171f",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "10px", color: "#fff", fontSize: "14px",
                    outline: "none"
                  }}
                />
              </div>

              {/* Category filters */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {categories.map(cat => (
                  <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{
                    padding: "8px 18px", borderRadius: "20px",
                    background: activeCategory === cat.id ? "linear-gradient(135deg, #c8a96e, #a07840)" : "rgba(255,255,255,0.05)",
                    border: activeCategory === cat.id ? "none" : "1px solid rgba(255,255,255,0.08)",
                    color: activeCategory === cat.id ? "#fff" : "#888",
                    fontWeight: "600", cursor: "pointer", fontSize: "13px",
                    transition: "all 0.2s ease"
                  }}>{cat.label}</button>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} onAdd={addToCart} />
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div style={{ textAlign: "center", padding: "80px", color: "#444" }}>
                <div style={{ fontSize: "14px" }}>No photos match your search.</div>
              </div>
            )}
          </div>
        )}

        {/* PHOTOGRAPHERS */}
        {activeTab === "photographers" && (
          <div style={{ paddingTop: "40px" }}>
            <div style={{ marginBottom: "36px" }}>
              <div style={{ color: "#c8a96e", fontSize: "11px", fontWeight: "700", letterSpacing: "2px", marginBottom: "8px" }}>OUR ARTISTS</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", margin: "0", color: "#fff" }}>Meet the Photographers</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
              {photographers.map(p => (
                <PhotographerCard key={p.id} photographer={p} onClick={() => setSelectedPhotographer(p)} />
              ))}
            </div>
          </div>
        )}

        {/* PRINTS */}
        {activeTab === "prints" && (
          <div style={{ paddingTop: "40px" }}>
            <div style={{ marginBottom: "36px" }}>
              <div style={{ color: "#c8a96e", fontSize: "11px", fontWeight: "700", letterSpacing: "2px", marginBottom: "8px" }}>SHOP</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", margin: "0 0 24px", color: "#fff" }}>Photo Prints Store</h2>
              {/* Category filters */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {categories.map(cat => (
                  <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{
                    padding: "8px 18px", borderRadius: "20px",
                    background: activeCategory === cat.id ? "linear-gradient(135deg, #c8a96e, #a07840)" : "rgba(255,255,255,0.05)",
                    border: activeCategory === cat.id ? "none" : "1px solid rgba(255,255,255,0.08)",
                    color: activeCategory === cat.id ? "#fff" : "#888",
                    fontWeight: "600", cursor: "pointer", fontSize: "13px",
                    transition: "all 0.2s ease"
                  }}>{cat.label}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} onAdd={addToCart} />
              ))}
            </div>
          </div>
        )}

        {/* PRICING */}
        {activeTab === "pricing" && (
          <div style={{ paddingTop: "60px", maxWidth: "900px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "50px" }}>
              <div style={{ color: "#c8a96e", fontSize: "11px", fontWeight: "700", letterSpacing: "2px", marginBottom: "12px" }}>PLANS</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", margin: "0 0 16px", color: "#fff" }}>Simple Pricing</h2>
              <p style={{ color: "#666", fontSize: "16px" }}>Choose the plan that fits your creative vision.</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
              {[
                {
                  name: "Starter", price: "$0", period: "forever",
                  features: ["5 downloads/mo", "Standard license", "Email support", "Basic filters"],
                  cta: "Get Started", highlight: false
                },
                {
                  name: "Pro", price: "$29", period: "per month",
                  features: ["Unlimited downloads", "Extended license", "Priority support", "Advanced tools", "Portfolio page", "Analytics"],
                  cta: "Start Free Trial", highlight: true
                },
                {
                  name: "Studio", price: "$79", period: "per month",
                  features: ["Everything in Pro", "Team accounts", "API access", "White-label", "Custom contracts", "Dedicated manager"],
                  cta: "Contact Sales", highlight: false
                }
              ].map(plan => (
                <div key={plan.name} style={{
                  background: plan.highlight ? "linear-gradient(145deg, #1e2535, #252c3e)" : "#13171f",
                  border: plan.highlight ? "1px solid rgba(200,169,110,0.4)" : "1px solid rgba(255,255,255,0.05)",
                  borderRadius: "20px", padding: "30px 24px",
                  position: "relative",
                  boxShadow: plan.highlight ? "0 20px 50px rgba(200,169,110,0.1)" : "none"
                }}>
                  {plan.highlight && (
                    <div style={{
                      position: "absolute", top: "-12px", left: "50%", transform: "translateX(-50%)",
                      background: "linear-gradient(135deg, #c8a96e, #a07840)",
                      color: "white", padding: "4px 16px", borderRadius: "20px",
                      fontSize: "11px", fontWeight: "800", letterSpacing: "1px"
                    }}>MOST POPULAR</div>
                  )}
                  <div style={{ marginBottom: "20px" }}>
                    <div style={{ color: "#888", fontSize: "13px", fontWeight: "600", marginBottom: "8px" }}>{plan.name}</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                      <span style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "42px", fontWeight: "800",
                        color: plan.highlight ? "#c8a96e" : "#fff"
                      }}>{plan.price}</span>
                      <span style={{ color: "#555", fontSize: "13px" }}>{plan.period}</span>
                    </div>
                  </div>
                  <div style={{ marginBottom: "24px" }}>
                    {plan.features.map(f => (
                      <div key={f} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 0", color: "#aaa", fontSize: "14px" }}>
                        <span style={{ color: "#c8a96e", fontSize: "14px" }}>+</span> {f}
                      </div>
                    ))}
                  </div>
                  <button onClick={() => alert(`Selected ${plan.name} plan!`)} style={{
                    width: "100%", padding: "12px",
                    background: plan.highlight ? "linear-gradient(135deg, #c8a96e 0%, #a07840 100%)" : "rgba(255,255,255,0.07)",
                    border: plan.highlight ? "none" : "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "10px", color: plan.highlight ? "#fff" : "#aaa",
                    fontWeight: "700", cursor: "pointer", fontSize: "14px"
                  }}>{plan.cta}</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* GLOBAL STYLES */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; background: #0b0d12; }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0b0d12; }
        ::-webkit-scrollbar-thumb { background: #2a2e3e; border-radius: 3px; }

        input::placeholder { color: #444; }
        input:focus { border-color: rgba(200,169,110,0.4) !important; }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes toastIn {
          from { opacity: 0; transform: translateX(-50%) translateY(-10px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
}