import { useState, FormEvent } from 'react';
import { X, Trash2, ShieldCheck, CreditCard, ChevronRight, Check } from 'lucide-react';
import { CartItem } from '../types';
import { TRANSLATIONS } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, size: 'S' | 'M' | 'L' | 'XL', delta: number) => void;
  onRemoveItem: (id: string, size: 'S' | 'M' | 'L' | 'XL') => void;
  onClearCart: () => void;
  lang: 'EN' | 'TH';
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  lang,
}: CartDrawerProps) {
  const t = TRANSLATIONS[lang];
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'paying' | 'success'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [receiptNumber, setReceiptNumber] = useState('');

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((acc, item) => acc + item.shirt.price * item.quantity, 0);

  const startCheckout = () => {
    setCheckoutStep('paying');
  };

  const processPayment = (e: FormEvent) => {
    e.preventDefault();
    setCheckoutStep('paying');
    setTimeout(() => {
      setReceiptNumber(`VME-${Math.floor(100000 + Math.random() * 900000)}`);
      setCheckoutStep('success');
    }, 1500);
  };

  const handleFinish = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-overlay">
      {/* Background Backdrop blur */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => checkoutStep !== 'paying' && onClose()}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0f172a]/70 backdrop-blur-xl border-l border-white/10 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center bg-white/5 backdrop-blur-md">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>{lang === 'EN' ? 'Cart Archive' : 'ตะกร้าสะสม'}</span>
              <span className="text-xs bg-[#e9c176]/10 text-[#e9c176] border border-[#e9c176]/20 px-2.5 py-0.5 rounded-full">
                {cartItems.length} {lang === 'EN' ? 'Items' : 'ชิ้น'}
              </span>
            </h2>
            <button
              id="btn-close-cart"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart View */}
          {checkoutStep === 'cart' && (
            <div className="flex-1 flex flex-col justify-between overflow-y-auto">
              {cartItems.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <ShieldCheck className="w-12 h-12 text-neutral-700 stroke-[1.5] mb-4" />
                  <p className="text-neutral-400 font-sans text-sm">{t.cartEmpty}</p>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-white/10">
                  {cartItems.map((item, index) => (
                    <div key={`${item.shirt.id}-${item.size}-${index}`} className="py-4 flex gap-4">
                      {/* Product Image */}
                      <div className="w-20 h-20 bg-white/5 rounded-lg p-2 border border-white/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                        <img
                          src={item.shirt.image}
                          alt={item.shirt.name}
                          className="w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
                        />
                      </div>

                      {/* Content details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-sans text-sm font-bold text-white leading-tight">
                              {item.shirt.name}
                            </h4>
                            <button
                              id={`btn-remove-${item.shirt.id}-${item.size}`}
                              onClick={() => onRemoveItem(item.shirt.id, item.size)}
                              className="p-1 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="font-mono text-[11px] text-[#e9c176] mt-1">
                            {item.shirt.year} • {t.size}: {item.size}
                          </p>
                        </div>

                        {/* Quantity and pricing */}
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center border border-white/10 rounded-lg overflow-hidden bg-white/5">
                            <button
                              id={`btn-qty-dec-${item.shirt.id}-${item.size}`}
                              onClick={() => onUpdateQuantity(item.shirt.id, item.size, -1)}
                              className="px-2.5 py-1 text-neutral-400 hover:text-white hover:bg-white/10 text-xs transition-colors cursor-pointer"
                            >
                              -
                            </button>
                            <span className="px-3 font-mono text-xs text-white">{item.quantity}</span>
                            <button
                              id={`btn-qty-inc-${item.shirt.id}-${item.size}`}
                              onClick={() => onUpdateQuantity(item.shirt.id, item.size, 1)}
                              className="px-2.5 py-1 text-neutral-400 hover:text-white hover:bg-white/10 text-xs transition-colors cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-mono text-sm font-semibold text-white">
                            ${(item.shirt.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Drawer footer / checkout trigger */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-white/10 bg-[#0f172a]/40 backdrop-blur-md space-y-4">
                  <div className="flex justify-between items-center font-sans text-sm font-medium">
                    <span className="text-neutral-400">{lang === 'EN' ? 'Cart Total' : 'ยอดรวมตะกร้า'}</span>
                    <span className="text-white font-mono text-lg font-bold">${totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-[#e9c176]/5 border border-[#e9c176]/10 p-3 rounded-lg text-[11px] text-[#e9c176]/80 leading-snug">
                    <ShieldCheck className="w-5 h-5 flex-shrink-0 text-[#e9c176]" />
                    <span>
                      {lang === 'EN'
                        ? 'Includes official Vintage Mee wax-sealed physical certificate of authenticity and 2-year stitch warranty.'
                        : 'รวมใบรับรองความเป็นแท้ดั้งเดิมแบบประทับตราครั่งของวินเทจมีและรับประกันตะเข็บเสื้อ 2 ปี'}
                    </span>
                  </div>
                  <button
                    id="btn-cart-checkout"
                    onClick={startCheckout}
                    className="w-full py-4 bg-[#e9c176] text-neutral-950 font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 shadow-lg cursor-pointer"
                  >
                    <span>{t.checkout}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Checkout / Paying View */}
          {checkoutStep === 'paying' && (
            <form onSubmit={processPayment} className="flex-1 flex flex-col justify-between p-6 overflow-y-auto">
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {lang === 'EN' ? 'Secure Payment Vault' : 'ห้องนิรภัยชำระเงินปลอดภัย'}
                  </h3>
                  <p className="text-neutral-400 text-xs leading-normal">
                    {lang === 'EN'
                      ? 'Select your payment token to finalize the acquisition. Funds are secured until authentication signature.'
                      : 'เลือกวิธีการชำระเงินของคุณเพื่อเสร็จสิ้นการจัดหา เงินทุนจะได้รับการคุ้มครองอย่างปลอดภัย'}
                  </p>
                </div>

                {/* Tabs */}
                <div className="grid grid-cols-2 gap-2 bg-white/5 p-1 rounded-lg border border-white/10 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2 text-xs font-semibold rounded cursor-pointer ${
                      paymentMethod === 'card' ? 'bg-[#e9c176] text-neutral-950' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Credit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`py-2 text-xs font-semibold rounded cursor-pointer ${
                      paymentMethod === 'paypal' ? 'bg-[#e9c176] text-neutral-950' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    PayPal
                  </button>
                </div>

                {paymentMethod === 'card' ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-mono text-neutral-400 mb-1">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-sm rounded-lg text-white p-3 font-sans"
                        placeholder="e.g. Eric Cantona"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-mono text-neutral-400 mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={19}
                        className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-sm rounded-lg text-white p-3 font-mono"
                        placeholder="4242 •••• •••• 1999"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider font-mono text-neutral-400 mb-1">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-sm rounded-lg text-white p-3 font-mono"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider font-mono text-neutral-400 mb-1">
                          Security CVV
                        </label>
                        <input
                          type="password"
                          required
                          maxLength={3}
                          className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-sm rounded-lg text-white p-3 font-mono"
                          placeholder="•••"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 border border-dashed border-white/10 rounded-xl text-center bg-white/5 space-y-3">
                    <CreditCard className="w-8 h-8 text-[#e9c176] mx-auto opacity-70" />
                    <p className="text-xs text-neutral-400">
                      {lang === 'EN'
                        ? 'Upon clicking confirmation below, you will be securely redirected to PayPal vault window.'
                        : 'เมื่อกดยืนยันด้านล่าง คุณจะได้รับการเชื่อมต่อไปยังหน้าต่างชำระเงินของ PayPal อย่างปลอดภัย'}
                    </p>
                  </div>
                )}
              </div>

              {/* Footer Pay Actions */}
              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-neutral-400">{lang === 'EN' ? 'Total Charge' : 'ยอดชำระสุทธิ'}</span>
                  <span className="text-white font-mono text-lg font-bold">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-neutral-300 font-semibold rounded-xl text-xs transition-colors cursor-pointer text-center"
                  >
                    Cancel
                  </button>
                  <button
                    id="btn-confirm-payment"
                    type="submit"
                    className="py-3 bg-[#e9c176] text-neutral-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 hover:brightness-110 shadow-lg cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{lang === 'EN' ? 'Authorize Payment' : 'อนุมัติการชำระเงิน'}</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Success / Sealed Receipt View */}
          {checkoutStep === 'success' && (
            <div className="flex-1 flex flex-col justify-between p-6 text-center overflow-y-auto">
              <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                  <Check className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-white uppercase tracking-tight">
                    {lang === 'EN' ? 'Acquisition Successful' : 'จัดหาประวัติศาสตร์สำเร็จ!'}
                  </h3>
                  <p className="text-[#e9c176] font-mono text-xs font-semibold">
                    RECEIPT ID: {receiptNumber}
                  </p>
                  <p className="text-neutral-400 text-xs max-w-xs mx-auto leading-normal">
                    {lang === 'EN'
                      ? 'Congratulations, collector. Your authentic retro kits have been locked for delivery packaging. Your physical certification envelope is being hot-wax sealed.'
                      : 'ยินดีด้วย นักสะสมระดับตำนาน เสื้อวินเทจของแท้ของคุณถูกล็อกเพื่อจัดเตรียมบรรจุหีบห่อเรียบร้อยแล้ว ซองใบรับรองประทับตราครั่งร้อนกำลังอยู่ในขั้นตอนการผลิต'}
                  </p>
                </div>

                {/* Styled Receipt Card */}
                <div className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-left font-mono text-xs space-y-2.5">
                  <div className="border-b border-white/10 pb-2 text-center text-[10px] text-neutral-500">
                    VINTAGE MEE SHIRT ARCHIVE • BANGKOK HQ
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">STATUS:</span>
                    <span className="text-emerald-400 font-bold">100% SECURE & CERTIFIED</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">COURIER:</span>
                    <span className="text-white">DHL EXPRESS INTERNATIONAL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">TOTAL ACQUIRED:</span>
                    <span className="text-[#e9c176] font-bold">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                id="btn-finish-checkout"
                onClick={handleFinish}
                className="w-full py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 cursor-pointer"
              >
                {lang === 'EN' ? 'Return to Gallery' : 'กลับสู่แกลเลอรี'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
