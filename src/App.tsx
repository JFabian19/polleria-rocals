import React, { useState, useMemo } from 'react';
import { Plus, Minus, ShoppingCart, X, ChevronRight, MessageCircle } from 'lucide-react';

// --- Data ---
const MENU_CATEGORIES = [
  {
    id: 'clasicos',
    name: "Los Clásicos",
    items: [
      { id: 'c1', name: "Pollo a la Brasa", description: "El rey de la casa. Jugoso pollo macerado con nuestra receta secreta, acompañado de papas fritas crujientes y ensalada fresca.", price: 65.00 },
      { id: 'c2', name: "Lomo Saltado", description: "Tradición peruana en su punto. Suaves trozos de lomo fino salteados al wok con cebolla, tomate y ají amarillo, servido con papas fritas y arroz.", price: 32.00 },
      { id: 'c3', name: "Tallarín Saltado", description: "Fideos al dente salteados a fuego fuerte con jugosos trozos de carne, verduras frescas y un toque oriental inconfundible.", price: 28.00 },
    ]
  },
  {
    id: 'chaufa',
    name: "Mundo Chaufa",
    items: [
      { id: 'ch1', name: "Chaufa Clásico", description: "Nuestro clásico arroz frito al wok con trocitos de pollo, huevo, cebollita china y el toque maestro de Rocal's.", price: 22.00 },
      { id: 'ch2', name: "Chaufa Amazónico", description: "Una explosión de sabor selva. Arroz chaufa con cecina ahumada, chorizo regional y plátano maduro frito.", price: 28.00 },
      { id: 'ch3', name: "Chorichaufa", description: "La combinación perfecta. Nuestro delicioso chaufa clásico coronado con rodajas de chorizo parrillero doradito.", price: 25.00 },
    ]
  },
  {
    id: 'piqueos',
    name: "Piqueos y Antojos",
    items: [
      { id: 'p1', name: "Salchipapa", description: "Clásica e infalible. Abundantes papas fritas doradas acompañadas de rodajas de hot dog y todas las cremas.", price: 18.00 },
      { id: 'p2', name: "Alitas Criollas", description: "Alitas crujientes bañadas en nuestra salsa criolla secreta, ligeramente picante y llena de sabor peruano.", price: 24.00 },
      { id: 'p3', name: "Alitas BBQ", description: "Un clásico americano. Alitas bañadas en una dulce y ahumada salsa barbacoa, perfectas para chuparse los dedos.", price: 24.00 },
      { id: 'p4', name: "Alitas Acevichadas", description: "Fusión atrevida. Alitas crujientes bañadas en nuestra cremosa y cítrica salsa acevichada, con un toque de togarashi.", price: 26.00 },
    ]
  },
  {
    id: 'bebidas',
    name: "Bebidas",
    items: [
      { id: 'b1', name: "Refresco de Maracuyá", description: "Refrescante y natural, hecho con pura pulpa de la fruta de la pasión.", price: 8.00 },
      { id: 'b2', name: "Refresco de Piña", description: "Dulce y tropical, preparado con piña fresca seleccionada.", price: 8.00 },
      { id: 'b3', name: "Limonada", description: "Clásica, heladita y en su punto exacto de acidez y dulzor.", price: 7.00 },
      { id: 'b4', name: "Gaseosa", description: "Variedad de sabores para acompañar tu comida (Personal).", price: 5.00 },
    ]
  }
];

const WHATSAPP_NUMBER = "51931710786";

// --- Types ---
type MenuItem = { id: string; name: string; description: string; price: number };
type CartItem = MenuItem & { quantity: number };

export default function App() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0].id);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // --- Cart Logic ---
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);
  const cartItemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const handleCheckout = () => {
    let text = "¡Hola Pollería Rocal's! 👋\nMe gustaría hacer el siguiente pedido:\n\n";
    cart.forEach(item => {
      text += `- ${item.quantity}x ${item.name} (S/ ${(item.price * item.quantity).toFixed(2)})\n`;
    });
    text += `\n*Total a pagar: S/ ${cartTotal.toFixed(2)}*\n\nPor favor, confírmenme el pedido. ¡Gracias!`;
    
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const activeCategoryData = MENU_CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-[#F4F4F4] font-sans flex flex-col items-center overflow-x-hidden pb-24 md:pb-10">
      {/* Hero / Branding Section */}
      <header className="w-full max-w-4xl pt-10 px-6 mb-10 flex flex-col items-center text-center">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center justify-center bg-white rounded-3xl p-4 shadow-[0_20px_50px_rgba(255,255,255,0.1)] w-fit hover:scale-105 transition-all duration-500 animate-float">
            <img 
              src="/polleria rocals.webp" 
              alt="Pollería Rocal's Logo" 
              className="w-40 h-40 md:w-52 md:h-52 object-contain"
            />
          </div>
          <div className="flex flex-col items-center">
            <h1 className="text-[56px] md:text-[84px] font-black leading-[0.8] uppercase tracking-[-3px] mt-4 text-white">
              Pollería<br/><span className="text-[#FF5E00]">Rocal's</span>
            </h1>
            <div className="h-1 w-24 bg-[#FF5E00] mt-6 rounded-full opacity-60"></div>
            <p className="text-[14px] md:text-[16px] text-[#FF5E00] font-bold uppercase tracking-[4px] mt-6">
              El sabor que te hace volver
            </p>
            <p className="mt-6 text-[14px] md:text-[16px] leading-relaxed text-[#A0A0A0] max-w-lg">
              Sabores ahumados genuinos preparados al carbón. <br/>
              Calidad premium desde la primera mordida.
            </p>
          </div>
        </div>
      </header>

      {/* Infinity Marquee */}
      <div className="w-full bg-[#FF5E00] py-4 transform -rotate-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative z-10 my-12 overflow-hidden border-y-2 border-white/10 flex">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-8">
              <span className="text-white text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
                EL MEJOR SABOR
              </span>
              <span className="text-white/40 text-2xl md:text-3xl animate-spin-slow">★</span>
            </div>
          ))}
        </div>
        <div className="flex whitespace-nowrap animate-marquee" aria-hidden="true">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-8">
              <span className="text-white text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
                EL MEJOR SABOR
              </span>
              <span className="text-white/40 text-2xl md:text-3xl animate-spin-slow">★</span>
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <main className="w-full max-w-5xl px-4 md:px-10 flex flex-col mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] mb-20">
          {MENU_CATEGORIES.map(category => (
            <div key={category.id} className="bg-[#262626] rounded-[24px] p-6 border border-white/5 flex flex-col">
              <h2 className="text-[12px] uppercase tracking-[3px] text-[#FF5E00] mb-3 flex items-center gap-[10px] after:content-[''] after:h-[1px] after:bg-[#FF5E00] after:flex-grow after:opacity-30">
                {category.name}
              </h2>
              <div className="w-full aspect-[16/9] bg-[#1A1A1A] rounded-xl border border-white/10 flex items-center justify-center mb-5 group-hover:border-[#FF5E00]/30 transition-colors">
                <p className="text-[#A0A0A0] text-[12px] uppercase tracking-widest font-bold">aca va imagen</p>
              </div>
              <ul className="flex flex-col gap-4 list-none">
                {category.items.map(item => (
                  <li key={item.id} className="flex justify-between items-start group">
                    <div className="max-w-[80%] pr-4">
                      <p className="text-[18px] font-bold mb-1">{item.name}</p>
                      <p className="text-[11px] text-[#A0A0A0] leading-[1.4]">{item.description}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="text-[16px] font-extrabold text-[#F4F4F4]">S/ {item.price.toFixed(2)}</span>
                      <button 
                        onClick={() => addToCart(item)}
                        className="w-8 h-8 rounded-full bg-white/10 text-white border-none flex items-center justify-center cursor-pointer text-[20px] transition-colors hover:bg-[#FF5E00]"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>

      {/* Floating Desktop Cart Button (Centered bottom) */}
      {cartItemCount > 0 && (
        <div 
          className="hidden md:flex fixed bottom-10 left-1/2 -translate-x-1/2 z-40 bg-[#FF5E00] p-5 rounded-[24px] text-white gap-8 items-center shadow-[0_20px_50px_rgba(255,94,0,0.4)] cursor-pointer hover:scale-[1.05] transition-all hover:shadow-[0_25px_60px_rgba(255,94,0,0.5)]" 
          onClick={() => setIsCartOpen(true)}
        >
          <div className="flex flex-col">
            <span className="font-bold text-[14px] opacity-80 uppercase tracking-widest">Mi Pedido ({cartItemCount})</span>
            <span className="font-black text-2xl">S/ {cartTotal.toFixed(2)}</span>
          </div>
          <div className="bg-white text-[#FF5E00] w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner">
            <ShoppingCart className="w-7 h-7" />
          </div>
        </div>
      )}

      {/* Mobile Cart Button */}
      {cartItemCount > 0 && (
        <div className="md:hidden fixed bottom-6 left-4 right-4 z-30">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-[#FF5E00] text-white p-4 rounded-[16px] shadow-[0_10px_30px_rgba(255,94,0,0.3)] flex items-center justify-between transition-transform active:scale-95"
          >
            <div className="flex items-center gap-3">
              <div className="bg-white text-[#FF5E00] p-2 rounded-full relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-[#1A1A1A] text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border border-[#FF5E00]">
                  {cartItemCount}
                </span>
              </div>
              <span className="font-bold text-[14px]">Ver pedido</span>
            </div>
            <span className="font-black text-lg">S/ {cartTotal.toFixed(2)}</span>
          </button>
        </div>
      )}

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-center items-end sm:items-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 transition-opacity">
          <div className="bg-[#262626] w-full max-w-md rounded-t-[24px] sm:rounded-[24px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-white/10">
            
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#262626] sticky top-0 z-10">
              <h2 className="text-[18px] font-bold text-[#F4F4F4] flex items-center gap-2 uppercase tracking-wide">
                <ShoppingCart className="w-5 h-5 text-[#FF5E00]" />
                Tu Pedido
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 bg-white/5 rounded-full text-[#A0A0A0] hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 flex-1">
              {cart.length === 0 ? (
                <div className="text-center py-10 text-[#A0A0A0]">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Tu carrito está vacío.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-bold text-[#F4F4F4] text-[15px]">{item.name}</h4>
                        <span className="text-[#FF5E00] font-extrabold text-[14px]">S/ {(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                      
                      <div className="flex items-center gap-3 bg-white/5 rounded-full p-1 border border-white/10">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center bg-transparent rounded-full text-[#F4F4F4] hover:bg-white/10 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold text-[#F4F4F4] w-4 text-center text-[14px]">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center bg-transparent rounded-full text-[#F4F4F4] hover:bg-white/10 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-[#1A1A1A] border-t border-white/10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[#A0A0A0] font-bold text-[14px] uppercase tracking-wider">Total</span>
                  <span className="text-[24px] font-black text-[#F4F4F4]">S/ {cartTotal.toFixed(2)}</span>
                </div>
                
                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#FF5E00] hover:bg-[#e65500] text-white p-4 rounded-[16px] font-bold text-[16px] flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-[0_10px_30px_rgba(255,94,0,0.3)]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Pedir por WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
