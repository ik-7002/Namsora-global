import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./PolicyPage.css";

const policies = {
  "/privacy-policy": {
    title: "Privacy Policy", intro: "This policy explains how Namsora Global handles information shared with us when you browse our website, request a quotation, or contact our team.", sections: [
      ["Information we may receive", "We may receive your name, phone number, email address, business name, delivery address, enquiry details and the products you ask us about. Basic technical information such as browser type, device information and pages visited may also be collected by the website or its hosting services."],
      ["How we use information", "We use enquiry and order information to respond to questions, prepare quotations, confirm product availability, coordinate dispatch and delivery, provide customer support, maintain business records and improve the website."],
      ["Quotations and payments", "Namsora Global currently uses an enquiry-and-quotation process and does not collect online payments through this website. Do not send card numbers, banking passwords, OTPs or other payment credentials through a website enquiry or WhatsApp message."],
      ["Sharing and service providers", "We do not sell personal information. Information may be shared with service providers who help operate the website, communicate with customers or fulfil an order, and with authorities where disclosure is required by law. We limit sharing to what is reasonably necessary."],
      ["Cookies and technical data", "The website or its hosting and analytics services may use cookies or similar technologies for essential functionality, performance and understanding site usage. You can manage cookies through your browser settings; disabling them may affect some site features."],
      ["Data security and retention", "We use reasonable administrative and technical measures to protect information. No internet transmission or storage system can be guaranteed completely secure. We retain information only as long as reasonably needed for enquiries, business records, legal obligations or dispute handling."],
      ["Your choices and requests", "You may contact us to request access to, correction of, or deletion of personal information you have provided, subject to applicable legal and record-keeping requirements. You may also ask us not to send promotional communications."],
      ["Third-party websites and updates", "Links to third-party websites are provided for convenience. Their privacy practices are governed by their own policies. We may update this policy from time to time; the latest version will be published on this page."],
      ["Contact", "For privacy-related questions, contact namsoraglobal@gmail.com or call +91 9667442237. Business address: House No. 787/88, Ground Floor, Rishi Nagar, Shakur Basti, Delhi - 110034."]
    ]
  },
  "/refund-policy": {
    title: "Refund Policy", intro: "We aim to supply products in good condition and resolve genuine delivery or product issues fairly. Please review this policy before confirming a quotation and order.", sections: [
      ["Report a problem promptly", "If an item arrives damaged, leaking, tampered with, defective or different from the confirmed order, contact us within 24 hours of delivery. Share your order or quotation reference, clear photographs of the outer package, shipping label and affected product, and a short description of the issue."],
      ["Inspection and resolution", "Our team will review the information and may request that the item and its packaging be retained for inspection. Where a claim is accepted, we will discuss an appropriate resolution, which may include replacement, credit or refund depending on the circumstances, product availability and applicable law."],
      ["Food and sealed products", "For food products and ingredients, please do not use or consume an item that appears damaged, opened, contaminated or tampered with. Keep it in its original packaging while the claim is reviewed. Opened, used or improperly stored products may not qualify for a return unless the issue is a verified defect or other remedy is required by law."],
      ["Change of mind and ordering errors", "Please check product name, variant, size, quantity and delivery details before confirming an order. Returns for a change of mind, incorrect selection or an order placed with incorrect details may not be accepted, except where required by applicable law."],
      ["Cancellations", "Request cancellation as soon as possible. A cancellation may be possible before the order is prepared or dispatched; after dispatch, cancellation may no longer be possible. Any applicable refund or adjustment will be communicated by our team."],
      ["How to contact us", "WhatsApp or call +91 9667442237, or email namsoraglobal@gmail.com. Please include your order reference and supporting photographs so we can assist efficiently."]
    ]
  },
  "/shipping-policy": {
    title: "Shipping Policy", intro: "Namsora Global supplies ingredients and confectionery products to customers and businesses. Dispatch and delivery arrangements are confirmed with the quotation or order confirmation.", sections: [
      ["Order confirmation and processing", "Adding products to the cart or sending an enquiry does not by itself create a confirmed order. Our team will first confirm the selected products, variants, quantities, pricing, availability, delivery charges (if any) and expected dispatch details. Processing begins after the order is expressly confirmed with our team."],
      ["Dispatch and delivery estimates", "Expected dispatch and delivery timelines depend on stock, destination, courier coverage and transport conditions. We will share available shipping details once the order is processed and ready for dispatch. Any estimate communicated is indicative and may change due to circumstances outside our reasonable control."],
      ["Delivery information", "Customers are responsible for providing a complete and accurate recipient name, phone number and delivery address. Please make sure someone is available to receive the shipment and respond to courier calls where needed."],
      ["Shipping updates and tracking", "Where tracking information is provided by the courier, we will share it with the customer after dispatch. Tracking scans and delivery estimates are managed by the carrier and may not update in real time."],
      ["Inspecting your shipment", "Please inspect the outer package on delivery. If the package is visibly damaged, opened or tampered with, photograph it before opening where possible and contact us within 24 hours. Refer to our Refund Policy for the process to report a damaged or incorrect item."],
      ["Delivery delays or failed delivery", "Courier delays, weather, service disruptions, remote-area coverage and incorrect or incomplete address details may affect delivery. If a shipment is delayed or returned, contact us and we will coordinate with the carrier where possible."],
      ["Shipping enquiries", "For dispatch or delivery questions, contact namsoraglobal@gmail.com or WhatsApp/call +91 9667442237."]
    ]
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions", intro: "These terms apply to your access to the Namsora Global website and your product enquiries and purchases. By using the website, you agree to these terms.", sections: [
      ["Website use", "You agree to use this website lawfully, provide accurate information in enquiries and not attempt to disrupt, damage or gain unauthorised access to the website or its systems."],
      ["Product information and availability", "We make reasonable efforts to display product descriptions, images, variants and prices accurately. Images are illustrative; packaging, labels or appearance may vary where a manufacturer updates its packaging. All products are subject to availability and manufacturer or supplier changes."],
      ["Original sealed packs", "Products are supplied in the manufacturers' original sealed packs, with the manufacturers' own labels, unless a product listing or written order confirmation expressly states otherwise. Customers should check the manufacturer's label for ingredients, allergen information, storage instructions, batch details and best-before or expiry information."],
      ["Prices, quotations and payment", "Prices displayed on the website, where shown, are indicative until confirmed by Namsora Global. A quotation may specify applicable taxes, delivery charges, validity and other order details. We do not process online payments on this website. Orders are confirmed only after quotation details are agreed and our team confirms the order and payment/settlement arrangements directly."],
      ["Orders and changes", "An enquiry, cart submission or WhatsApp message is a request for information and is not an acceptance of an order. We may decline or amend a request where stock, pricing, delivery or product information changes. Any agreed changes to products or quantities should be confirmed in writing by our team."],
      ["Shipping, returns and refunds", "Shipping arrangements and estimates are communicated during order confirmation. Issues involving damaged, defective or incorrect products are handled under our Refund Policy. Please report delivery issues promptly and retain the original packaging."],
      ["Customer responsibilities", "You are responsible for selecting suitable products, checking product labels and allergen information, storing and using products according to manufacturer instructions, and providing accurate contact and delivery details."],
      ["Intellectual property", "Website text, branding, logos, graphics and original design elements belong to Namsora Global or their respective rights holders. Manufacturer names and trademarks belong to their respective owners. You may not reproduce or commercially use website content without permission."],
      ["Third-party services and liability", "The website may link to third-party services such as maps, messaging platforms or courier tracking. Their services are governed by their own terms. To the extent permitted by law, Namsora Global is not responsible for interruptions or delays caused by third-party services or events beyond our reasonable control. Nothing in these terms excludes rights or remedies that cannot legally be excluded."],
      ["Changes and governing law", "We may update these terms by publishing a revised version on this page. These terms are governed by the laws of India. Subject to applicable law, courts having jurisdiction in Delhi, India will hear disputes."],
      ["Contact", "For questions about these terms, contact namsoraglobal@gmail.com or +91 9667442237. Address: House No. 787/88, Ground Floor, Rishi Nagar, Shakur Basti, Delhi - 110034."]
    ]
  }
};

function PolicyPage() {
  const { pathname } = useLocation();
  const policy = policies[pathname] || policies["/privacy-policy"];
  React.useEffect(() => { document.title = `${policy.title} | Namsora Global`; }, [policy.title]);
  return (
    <main className="policy-page">
      <div className="policy-breadcrumb"><Link to="/">Home</Link><span>›</span><span>Policies</span><span>›</span><strong>{policy.title}</strong></div>
      <header className="policy-hero"><span className="policy-eyebrow">NAMSORA GLOBAL · CUSTOMER INFORMATION</span><h1>{policy.title}</h1><p>{policy.intro}</p></header>
      <article className="policy-content">
        {policy.sections.map(([heading, body], index) => <section key={heading}><span className="policy-number">{String(index + 1).padStart(2, "0")}</span><div><h2>{heading}</h2><p>{body}</p></div></section>)}
        <div className="policy-contact"><strong>Need help?</strong><p>Our team is happy to assist with your questions.</p><a href="https://wa.me/919667442237" target="_blank" rel="noopener noreferrer">CONTACT US ON WHATSAPP ↗</a></div>
      </article>
    </main>
  );
}

export default PolicyPage;
