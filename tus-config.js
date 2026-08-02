/**
 * TÚS Experience — site config
 * WhatsApp Business: ülke kodu ile, + ve boşluk olmadan.
 * Örnek: 905321234567
 * Numarayı buraya yazman yeterli.
 */
window.TUS_CONFIG = {
  whatsapp: "905000000000", // ← gerçek Business numarasını buraya koy
  instagram: "https://www.instagram.com/tus.experience/",
};

window.tusWhatsAppUrl = function (message) {
  var phone = (window.TUS_CONFIG && window.TUS_CONFIG.whatsapp) || "";
  phone = String(phone).replace(/\D/g, "");
  var text = encodeURIComponent(message || "Merhaba, TÚS Experience siparişi vermek istiyorum.");
  return "https://wa.me/" + phone + "?text=" + text;
};

window.tusWhatsAppOrderMessage = function (product, sizeMl) {
  var size = String(sizeMl || "500");
  var price = product.prices && product.prices[size] != null ? product.prices[size] : "";
  var priceText = price !== "" && window.tusFormatPrice ? window.tusFormatPrice(price) : "";
  return (
    "Merhaba, TÚS Experience üzerinden sipariş vermek istiyorum.\n\n" +
    "Ürün: " + product.name + "\n" +
    "Ölçü: " + size + " ml" + (priceText ? " — " + priceText : "") + "\n\n" +
    "Siparişimi onaylar mısınız?"
  );
};
