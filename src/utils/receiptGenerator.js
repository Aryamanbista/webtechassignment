import { jsPDF } from 'jspdf';

export const generateReceipt = (orderData) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  // Header
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('FurniHome', 20, y);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100);
  doc.text('Order Receipt', pageWidth - 20, y, { align: 'right' });
  
  y += 15;
  doc.setDrawColor(200);
  doc.line(20, y, pageWidth - 20, y);
  
  y += 15;

  // Order Info
  doc.setTextColor(0);
  doc.setFontSize(11);
  doc.text(`Order ID: #${orderData.orderId}`, 20, y);
  doc.text(`Date: ${orderData.date}`, pageWidth - 20, y, { align: 'right' });
  
  y += 20;

  // Items Header
  doc.setFont('helvetica', 'bold');
  doc.text('Item', 20, y);
  doc.text('Qty', 120, y);
  doc.text('Price', 150, y);
  doc.text('Total', pageWidth - 20, y, { align: 'right' });
  
  y += 5;
  doc.setDrawColor(200);
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  // Items
  doc.setFont('helvetica', 'normal');
  orderData.items.forEach(item => {
    doc.text(item.name.substring(0, 35), 20, y);
    doc.text(item.quantity.toString(), 125, y);
    doc.text(`$${item.price.toFixed(2)}`, 150, y);
    doc.text(`$${(item.price * item.quantity).toFixed(2)}`, pageWidth - 20, y, { align: 'right' });
    y += 10;
  });

  y += 10;
  doc.line(20, y, pageWidth - 20, y);
  y += 15;

  // Totals
  doc.text('Subtotal:', 120, y);
  doc.text(`$${orderData.subtotal.toFixed(2)}`, pageWidth - 20, y, { align: 'right' });
  y += 8;

  doc.text('Shipping:', 120, y);
  doc.text(orderData.shipping === 0 ? 'FREE' : `$${orderData.shipping.toFixed(2)}`, pageWidth - 20, y, { align: 'right' });
  y += 8;

  doc.text('Tax:', 120, y);
  doc.text(`$${orderData.tax.toFixed(2)}`, pageWidth - 20, y, { align: 'right' });
  y += 10;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Total:', 120, y);
  doc.text(`$${orderData.total.toFixed(2)}`, pageWidth - 20, y, { align: 'right' });

  y += 25;

  // Shipping Address
  doc.setFontSize(11);
  doc.text('Shipping Address:', 20, y);
  y += 8;
  doc.setFont('helvetica', 'normal');
  const addr = orderData.shippingAddress;
  doc.text(`${addr.firstName} ${addr.lastName}`, 20, y);
  y += 6;
  doc.text(addr.address, 20, y);
  y += 6;
  doc.text(`${addr.city}, ${addr.state} ${addr.zipCode}`, 20, y);

  // Footer
  y = doc.internal.pageSize.getHeight() - 30;
  doc.setFontSize(9);
  doc.setTextColor(128);
  doc.text('Thank you for shopping with FurniHome!', pageWidth / 2, y, { align: 'center' });
  y += 6;
  doc.text('Questions? Contact us at support@furnihome.com', pageWidth / 2, y, { align: 'center' });

  // Save
  doc.save(`FurniHome_Receipt_${orderData.orderId}.pdf`);
};
