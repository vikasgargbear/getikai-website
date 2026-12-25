// Public day-to-day Ikai user guides (strictly product usage — zero internal/technical details)
window.IKAI_GUIDES = [
  {
    id: 'create-invoice',
    category: 'Billing',
    title: 'How to create a GST Sales Invoice in Ikai',
    title_hi: 'Ikai mein GST Sales Invoice kaise banayein',
    summary: 'Make a clean GST bill with automatic batch selection, UPI payment QR, and 1-tap WhatsApp sharing.',
    appHash: '#/sales/sales-invoice',
    screenshot: './screens/home-overview.webp',
    screenshotCaption: 'Ikai workspace: jump straight to Sales Invoice, Collections, or Stock from the home screen.',
    keywords: ['invoice', 'bill', 'sale', 'gst', 'create bill', 'new bill', 'billing'],
    steps: [
      'Open Ikai and click Sales → New Sales Invoice from the left menu.',
      'Select the Party (chemist or buyer). Their GSTIN, credit balance, and state tax type (CGST+SGST or IGST) load automatically.',
      'Search and add items. Ikai shows available batches with expiry dates so you pick the right batch in one click.',
      'Review quantities, discount/scheme, and invoice total, then click Save & Issue Bill.',
      'Click Send on WhatsApp to share the GST PDF and 1-tap UPI payment link immediately.'
    ],
    tip: 'If a purchase bill is still pending, Ikai highlights the stock gap clearly without blocking your counter speed.'
  },
  {
    id: 'ctrl-p-whatsapp',
    category: 'WhatsApp',
    title: 'How to press Ctrl+P in Marg or Tally to send a bill on WhatsApp',
    title_hi: 'Marg ya Tally mein Ctrl+P dabakar WhatsApp par bill kaise bhejein',
    summary: 'Send any bill straight from Marg, Tally, or Busy to your buyer’s WhatsApp at ₹0 extra cost.',
    appHash: '#/sales/sales-history',
    screenshot: './screens/ctrl-p-whatsapp.webp',
    screenshotCaption: 'Sales History & Print-to-WhatsApp: share GST bills directly on WhatsApp at ₹0 extra cost.',
    keywords: ['ctrl+p', 'print', 'whatsapp', 'printer', 'marg bill', 'tally bill', 'pdf'],
    steps: [
      'Install the Ikai Desktop App once on your Windows billing PC from app.getikai.com/downloads/Ikai-Setup.exe.',
      'Open Marg, Tally, or Busy and open any sales bill you want to share.',
      'Press Ctrl+P and choose "Ikai WhatsApp" from the Windows printer list.',
      'Ikai automatically reads the party name, bill number, and amount, and opens WhatsApp with the PDF and 1-tap UPI link ready to send.'
    ],
    tip: 'Works on your own WhatsApp number at ₹0 per-message cost.'
  },
  {
    id: 'todays-collections',
    category: 'Collections',
    title: 'How to run Today’s Collections and follow up on overdue dues',
    title_hi: 'Aaj ki collections aur overdue follow-up kaise karein',
    summary: 'Start every morning with a prioritized list of overdue parties and send verified ledger PDFs in 1 tap.',
    appHash: '#/collections',
    screenshot: './screens/todays-collections.webp',
    screenshotCaption: 'Today’s Collections: prioritized overdue queue with 1-tap verified WhatsApp statements.',
    keywords: ['collection', 'overdue', 'payment', 'khata', 'dues', 'reminder', 'paisa', 'ledger'],
    steps: [
      'Open Home or click Collections in Ikai on your phone or desktop.',
      'Parties in good standing are hidden by default so you only see accounts that need attention today.',
      'Tap a party to view their overdue bills, or tap the WhatsApp button to send a polite reminder with their verified Account Statement PDF.',
      'Use the 3-dot menu on any party card to open their full Ledger or record a follow-up note.'
    ],
    tip: 'Never worry about sending wrong balances: Ikai only shares statements for verified, linked ledgers.'
  },
  {
    id: 'marg-tally-reconcile',
    category: 'Sync & Tally',
    title: 'How to reconcile Marg and Tally and export the Accountant PDF',
    title_hi: 'Marg aur Tally ka milan kaise karein aur Accountant PDF kaise nikalein',
    summary: 'Find missing bills, amount differences, and date shifts before GST filing, then hand one clean PDF to your accountant.',
    appHash: '#/master/data-migration',
    screenshot: './screens/marg-tally-reconcile.webp',
    screenshotCaption: '5-step MARG ↔ Tally Reconciliation with 1-click Accountant PDF export.',
    keywords: ['reconcile', 'tally', 'marg', 'mismatch', 'accountant', 'pdf', 'gst', 'difference', 'missing bill'],
    steps: [
      'Go to Masters & Settings → Data Sync → Reconcile.',
      'Work through the 5 guided steps: Same bills, Amount/Date differences, Missing/Cancelled bills, Tally-only entries, and Party linking.',
      'Use "Approve round-offs (≤₹5)" or "Approve date shifts" to clear minor differences in one click.',
      'Click "Accountant PDF" at the top right to download a clean, grouped list (Sales, CN/DN, Purchases) to send to your CA on WhatsApp.'
    ],
    tip: 'Link differing party names once in Step 5 (Party linking) so future syncs match them automatically.'
  },
  {
    id: 'stock-cleanup',
    category: 'Stock',
    title: 'How to clean up Negative Stock, Missing Expiry, and ₹0 MRP in Marg',
    title_hi: 'Marg mein Negative Stock aur Missing Expiry kaise theek karein',
    summary: 'Split messy stock into Top 20 daily sprints and send role-wise PDFs to your operator or storekeeper on WhatsApp.',
    appHash: '#/inventory/stock',
    screenshot: './screens/stock-cleanup.webp',
    screenshotCaption: 'Stock & Expiry overview: spot near-expiry batches and delegate Top 20 cleanup sheets.',
    keywords: ['negative stock', 'stock', 'expiry', 'batch', 'mrp', 'cleanup', 'storekeeper', 'godown'],
    steps: [
      'Open Inventory → Current Stock and click the "MARG stock" panel.',
      'Pick a cleanup bucket: Negative stock, Missing batch/expiry, Zero cost/MRP, or Unit mismatch.',
      'Keep "Top 20 today" selected so your staff gets a manageable 1-page list they can finish in 10 minutes.',
      'Click "Operator PDF" / "Storekeeper PDF" or "Send on WhatsApp" to delegate the list. Once fixed in Marg, the next 15-minute sync updates Ikai automatically.'
    ],
    tip: 'Missing batch/expiry PDFs include blank "Actual Batch" and "Actual Expiry" boxes for your storekeeper to fill from the rack.'
  },
  {
    id: 'windows-setup',
    category: 'Setup',
    title: 'How to install the Ikai Windows Desktop App (15-min Marg & Tally sync)',
    title_hi: 'Ikai Windows Desktop App kaise install karein',
    summary: 'One installer sets up the Ikai Desktop icon, automatic Marg & Tally sync, and the Ctrl+P WhatsApp printer.',
    appHash: '#/master/data-migration?tab=sync',
    keywords: ['windows', 'install', 'exe', 'desktop', 'sync', 'setup', 'download', 'smartscreen'],
    steps: [
      'Download Ikai-Setup.exe directly from https://app.getikai.com/downloads/Ikai-Setup.exe on your Windows billing PC.',
      'Run the installer and leave all 3 features checked (Ikai Desktop App, WhatsApp Bill Printer, Automatic Marg & Tally Sync).',
      'Confirm your detected Marg / Tally folder (or click Change folder) and click Install Ikai Now.',
      'Sign in once with your Ikai account. Sync runs automatically every 15 minutes in the background, even when Tally is closed.'
    ],
    tip: 'If Windows shows "Windows protected your PC" on our pilot installer, click "More info" → "Run anyway".'
  },
  {
    id: 'customer-kyc',
    category: 'WhatsApp',
    title: 'How to collect missing GSTIN, Drug Licence, and shop GPS on WhatsApp',
    title_hi: 'WhatsApp par party ka GSTIN, Drug Licence aur GPS kaise lein',
    summary: 'Send a 30-second WhatsApp KYC link to buyers instead of chasing documents on phone calls.',
    appHash: '#/master/customer-kyc',
    screenshot: './screens/customer-kyc.webp',
    screenshotCaption: 'Customer KYC: track missing GSTIN, Drug Licence, and send 30-second WhatsApp KYC links.',
    keywords: ['kyc', 'gstin', 'drug licence', 'dl', 'gps', 'phone', 'customer'],
    steps: [
      'Open Masters & Settings → Customer KYC.',
      'Filter parties with missing GSTIN, Drug Licence, or shop location.',
      'Click Send KYC Link on WhatsApp for any party.',
      'Once the buyer submits their details, review and approve them in one click to update your master records.'
    ],
    tip: 'Keeping DL expiry dates updated prevents compliance surprises during inspections.'
  },
  {
    id: 'distributor-website',
    category: 'Growth',
    title: 'How to publish your own B2B Distributor Website in 60 seconds',
    title_hi: 'Apni Distributor Website 60 second mein kaise live karein',
    summary: 'Get your own yourfirm.getikai.com storefront with your brand color, GSTIN, branches, and product catalogue.',
    appHash: '#/master/company',
    keywords: ['website', 'storefront', 'catalogue', 'catalog', 'pdf upload', 'domain', 'publish'],
    steps: [
      'Go to Masters & Settings → Company → Website tab.',
      'Turn on "Publish website publicly" and choose your address (e.g. yourfirm.getikai.com) or add your custom domain.',
      'Pick a template (Pharma Distributor or Clean Wholesale Catalogue), confirm your WhatsApp enquiry number, and click Save & publish.',
      'Optional: Drop a CSV, Excel, or Visual Aid PDF in the Catalogue Drop box to publish your product list automatically.'
    ],
    tip: 'Share your website link in your WhatsApp Business bio so new chemists can browse your catalogue and request quotes.'
  }
];
