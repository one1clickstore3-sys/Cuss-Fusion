export interface WhatsAppNotificationPayload {
  recipientPhone: string;
  templateType: 
    | 'order_created' 
    | 'order_confirmed' 
    | 'order_shipped' 
    | 'order_delivered' 
    | 'order_cancelled'
    | 'wholesaler_application_received'
    | 'wholesaler_approved'
    | 'wholesaler_rejected'
    | 'marketer_application_received'
    | 'marketer_approved'
    | 'marketer_rejected';
  data: Record<string, any>;
}

export interface EmailNotificationPayload {
  recipientEmail: string;
  subject: string;
  templateType: string;
  data: Record<string, any>;
}

/**
 * Clean Notification Service Abstraction
 * Formats WhatsApp messages according to Meta WhatsApp Business API guidelines
 * and prepares transactional email payloads.
 */
export const NotificationService = {
  // Format human-readable WhatsApp message for preview/admin trigger
  formatOrderWhatsAppMessage(order: any): string {
    const itemsList = (order.items || [])
      .map((item: any) => `• ${item.productName} (${item.sku || 'Standard'}) x${item.quantity} = Rs. ${item.subtotal}`)
      .join('\n');

    return `🌊 *NEW ORDER ALERT - CUSS FUSION PVT LTD*\n` +
      `------------------------------------\n` +
      `*Order #:* ${order.orderNumber || order.orderId}\n` +
      `*Customer:* ${order.customerName}\n` +
      `*Phone:* ${order.customerPhone}\n` +
      `*City/Area:* ${order.customerCity}, ${order.customerAddress}\n` +
      `\n*Items:*\n${itemsList}\n\n` +
      `*Subtotal:* Rs. ${order.subtotal}\n` +
      `*Discount:* Rs. ${order.discount || 0}\n` +
      `*Delivery Fee:* Rs. ${order.shippingFee || 0}\n` +
      `*Total Amount:* Rs. ${order.total}\n` +
      `*Payment:* ${order.paymentMethod?.toUpperCase()} (${order.paymentStatus || 'pending'})\n` +
      `*Source:* ${order.source || order.utmSource || 'Direct'}\n` +
      `*Campaign:* ${order.utmCampaign || 'Organic'}\n` +
      `*Status:* ${order.orderStatus?.toUpperCase() || 'PENDING'}\n` +
      `------------------------------------\n` +
      `Track online: https://cussfusion.com/tracker?order=${order.orderNumber}`;
  },

  formatApplicationWhatsAppMessage(app: any): string {
    const isWholesale = app.type === 'wholesaler';
    return `📋 *NEW ${isWholesale ? 'WHOLESALER' : 'MARKETER'} APPLICATION*\n` +
      `------------------------------------\n` +
      `*Applicant:* ${app.formData?.fullName || 'N/A'}\n` +
      `*Business/Channel:* ${app.formData?.businessName || app.formData?.marketingMethod || 'N/A'}\n` +
      `*Phone/WhatsApp:* ${app.formData?.phone || app.formData?.whatsapp || 'N/A'}\n` +
      `*City:* ${app.formData?.city || 'Peshawar'}\n` +
      `*Estimated Volume:* ${app.formData?.estimatedMonthlyPurchase || app.formData?.audienceSize || 'N/A'}\n` +
      `*Submitted At:* ${new Date().toLocaleString()}\n` +
      `------------------------------------\n` +
      `Review in Admin Portal: https://cussfusion.com/admin/applications`;
  },

  // Dispatch function (can log, send to /api/notifications or webhook)
  async dispatchWhatsApp(payload: WhatsAppNotificationPayload): Promise<{ success: boolean; message: string }> {
    console.log('[NotificationService] WhatsApp notification prepared:', payload);
    // In production, this proxies to secure server endpoint /api/whatsapp/send
    try {
      // Simulate real dispatch preparation
      return {
        success: true,
        message: `Notification queued for ${payload.recipientPhone} (${payload.templateType})`,
      };
    } catch (err: any) {
      console.error('[NotificationService] Dispatch error:', err);
      return { success: false, message: err.message };
    }
  },

  async dispatchEmail(payload: EmailNotificationPayload): Promise<{ success: boolean; message: string }> {
    console.log('[NotificationService] Email notification prepared:', payload);
    return {
      success: true,
      message: `Email queued for ${payload.recipientEmail} (${payload.subject})`,
    };
  }
};
