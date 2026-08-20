/**
 * CUSS FUSION (PVT LTD) - Official WhatsApp Integration Engine
 * Official Helpline & Order Number: +92 302 9443537
 */

export const WHATSAPP_PHONE_RAW = '923029443537';
export const WHATSAPP_PHONE_DISPLAY = '+92 302 9443537';
export const WHATSAPP_PHONE_INTL = '+923029443537';

/**
 * Builds standard wa.me direct chat link
 */
export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encoded}`;
}

/**
 * Directly opens WhatsApp chat in current/new window
 */
export function openWhatsApp(message: string): void {
  const url = getWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Pre-formatted Customer Order message from Shopping Cart / Checkout
 */
export function generateCustomerOrderMessage(data: {
  customerName: string;
  phone: string;
  city: string;
  address: string;
  items: Array<{
    name: string;
    size: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  discount?: number;
  shippingFee: number;
  grandTotal: number;
  paymentMethod?: string;
  notes?: string;
}): string {
  const itemListText = data.items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* (${item.size})\n   Qty: ${item.quantity} × Rs. ${item.price} = *Rs. ${item.quantity * item.price}*`
    )
    .join('\n');

  const discountLine = data.discount && data.discount > 0 ? `\n🎁 *Discount:* -Rs. ${data.discount}` : '';
  const shippingLine = data.shippingFee === 0 ? 'FREE (Peshawar Express)' : `Rs. ${data.shippingFee}`;

  return `🌊 *NEW CUSTOMER ORDER - CUSS FUSION PVT LTD*
━━━━━━━━━━━━━━━━━━━━
👤 *Customer Name:* ${data.customerName || 'Customer'}
📞 *Contact Number:* ${data.phone || 'N/A'}
📍 *Delivery City:* ${data.city || 'Peshawar'}
🏠 *Full Address:* ${data.address || 'N/A'}
💳 *Payment Mode:* ${data.paymentMethod || 'Cash on Delivery (COD)'}

📦 *ORDERED PRODUCTS:*
${itemListText}

━━━━━━━━━━━━━━━━━━━━
💰 *Subtotal:* Rs. ${data.subtotal}${discountLine}
🚚 *Delivery:* ${shippingLine}
💎 *GRAND TOTAL:* *Rs. ${data.grandTotal}*
━━━━━━━━━━━━━━━━━━━━
📝 *Special Instructions:* ${data.notes || 'Please confirm dispatch time.'}

_Order submitted via CUSS FUSION official web portal._`;
}

/**
 * Quick Single-Product Order WhatsApp Message
 */
export function generateQuickProductOrderMessage(data: {
  productName: string;
  size: string;
  price: number;
  quantity?: number;
  customerName?: string;
  city?: string;
}): string {
  const qty = data.quantity || 1;
  const total = data.price * qty;

  return `💧 *QUICK ORDER ENQUIRY - ${data.productName.toUpperCase()}*
━━━━━━━━━━━━━━━━━━━━
📌 *Product:* ${data.productName}
📏 *Packaging Size:* ${data.size}
🔢 *Quantity:* ${qty} units
💵 *Unit Price:* Rs. ${data.price}
💎 *Estimated Total:* Rs. ${total}
━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${data.customerName || 'Valued Customer'}
📍 *Delivery Location:* ${data.city || 'Peshawar, KPK'}

_Assalam-o-Alaikum, I want to confirm an express delivery for this product. Please share confirmation and delivery ETA._`;
}

/**
 * Wholesaler / Bulk Commercial Dealership Application
 */
export function generateWholesalerInquiryMessage(data: {
  businessName: string;
  contactPerson: string;
  phone: string;
  email?: string;
  city: string;
  businessType: string;
  productsInterested: string;
  estimatedMonthlyVolume: string;
  notes?: string;
}): string {
  return `🏢 *B2B WHOLESALER / DEALERSHIP APPLICATION*
━━━━━━━━━━━━━━━━━━━━
*CUSS FUSION PVT LTD (Reg: 0293431)*
━━━━━━━━━━━━━━━━━━━━
🏢 *Business / Shop Name:* ${data.businessName}
👤 *Contact Person:* ${data.contactPerson}
📞 *Phone / WhatsApp:* ${data.phone}
📧 *Email:* ${data.email || 'N/A'}
📍 *City / Area:* ${data.city}
🏪 *Business Category:* ${data.businessType}

📦 *COMMERCIAL DETAILS:*
💧 *Products of Interest:* ${data.productsInterested}
📊 *Expected Monthly Volume:* ${data.estimatedMonthlyVolume}

📝 *Additional Details:*
${data.notes || 'Requesting wholesale rate card, delivery schedule, and dealer terms for our region.'}
━━━━━━━━━━━━━━━━━━━━
_Submitted via CUSS FUSION Wholesaler Portal._`;
}

/**
 * Marketer / Affiliate Partner Application
 */
export function generateMarketerInquiryMessage(data: {
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  experience: string;
  marketingChannels: string;
  targetAudienceOrReach: string;
  notes?: string;
}): string {
  return `🚀 *MARKETER & AFFILIATE PARTNER APPLICATION*
━━━━━━━━━━━━━━━━━━━━
*CUSS FUSION PVT LTD (Reg: 0293431)*
━━━━━━━━━━━━━━━━━━━━
👤 *Full Name:* ${data.fullName}
📞 *Phone / WhatsApp:* ${data.phone}
📧 *Email:* ${data.email || 'N/A'}
📍 *City / Location:* ${data.city}

💼 *MARKETING PROFILE:*
📈 *Experience / Background:* ${data.experience}
📣 *Promotion Channels:* ${data.marketingChannels}
🎯 *Estimated Audience / Monthly Reach:* ${data.targetAudienceOrReach}

📝 *Strategy / Notes:*
${data.notes || 'Looking forward to earning sales commissions & marketing ZEYNO / ELORA in our regional network.'}
━━━━━━━━━━━━━━━━━━━━
_Submitted via CUSS FUSION Marketer Network._`;
}

/**
 * Turnkey Private Label & Custom Branding Request
 */
export function generatePrivateLabelInquiryMessage(data: {
  brandName: string;
  contactPerson: string;
  phone: string;
  bottleSize: string;
  capColor: string;
  labelType: string;
  monthlyVolume: string;
  deliveryCity: string;
  notes?: string;
}): string {
  return `🏷️ *TURNKEY PRIVATE LABEL / BRANDING INQUIRY*
━━━━━━━━━━━━━━━━━━━━
*CUSS FUSION PVT LTD (We Bottle Your Brand)*
━━━━━━━━━━━━━━━━━━━━
✨ *Custom Brand Name:* ${data.brandName}
👤 *Contact Person:* ${data.contactPerson}
📞 *Phone / WhatsApp:* ${data.phone}
📍 *Delivery City:* ${data.deliveryCity || 'Peshawar'}

🍾 *PACKAGING SPECIFICATIONS:*
📏 *Bottle Size:* ${data.bottleSize}
🎨 *Custom Cap Color:* ${data.capColor}
🏷️ *Label Finish:* ${data.labelType}
📊 *Target Volume:* ${data.monthlyVolume}

📝 *Project Requirements:*
${data.notes || 'Please provide quotation with custom label printing, bottle blowing, filling, and delivery timeline.'}
━━━━━━━━━━━━━━━━━━━━
_Submitted via CUSS FUSION Private Label Portal._`;
}

/**
 * Monthly Subscription Plan WhatsApp Message
 */
export function generateSubscriptionInquiryMessage(data: {
  planName: string;
  price: number | string;
  bottlesPerMonth: string | number;
  preferredArea?: string;
  customerName?: string;
  phone?: string;
}): string {
  return `🔄 *MONTHLY WATER SUBSCRIPTION INQUIRY*
━━━━━━━━━━━━━━━━━━━━
*CUSS FUSION PVT LTD (Reg: 0293431)*
━━━━━━━━━━━━━━━━━━━━
💎 *Plan Selected:* ${data.planName}
💵 *Monthly Rate:* Rs. ${data.price}
📦 *Monthly Quota:* ${data.bottlesPerMonth} bottles
📍 *Delivery Zone:* ${data.preferredArea || 'Peshawar'}
━━━━━━━━━━━━━━━━━━━━
👤 *Customer:* ${data.customerName || 'Resident / Business'}
📞 *Contact:* ${data.phone || 'N/A'}

_Assalam-o-Alaikum, I want to book this scheduled monthly mineral water supply for my home/office. Please confirm delivery days and start date._`;
}

/**
 * Monthly Subscription Plan WhatsApp Message
 */
export function generateSubscriptionMessage(data: {
  planTitle: string;
  price: string;
  bottlesPerMonth: string;
  customerName?: string;
  phone?: string;
  address?: string;
  city?: string;
}): string {
  return `🔄 *MONTHLY WATER SUBSCRIPTION REQUEST*
━━━━━━━━━━━━━━━━━━━━
*CUSS FUSION PVT LTD - Pure Hydration Plan*
━━━━━━━━━━━━━━━━━━━━
💎 *Plan Name:* ${data.planTitle}
💵 *Subscription Price:* ${data.price}
📦 *Monthly Quota:* ${data.bottlesPerMonth}
━━━━━━━━━━━━━━━━━━━━
👤 *Customer Name:* ${data.customerName || 'Customer'}
📞 *Phone:* ${data.phone || 'N/A'}
📍 *City:* ${data.city || 'Peshawar'}
🏠 *Address:* ${data.address || 'N/A'}

_Assalam-o-Alaikum, I want to activate this regular monthly delivery schedule. Please confirm initial bottle dispatch._`;
}
