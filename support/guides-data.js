// Public day-to-day Ikai user guides (strictly product usage — zero internal/technical details)
window.IKAI_GUIDES = [
  {
    id: 'create-invoice',
    category: 'Billing',
    title: 'How to create a GST Sales Invoice in Ikai',
    title_hi: 'Ikai mein GST Sales Invoice kaise banayein',
    summary: 'Make a clean GST bill with automatic batch selection, UPI payment QR, and 1-tap WhatsApp sharing.',
    appHash: '#/sales/invoice',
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
  },
  {
    id: 'sales-return-cn',
    category: 'Billing',
    title: 'How to process a Sales Return and issue a Credit Note (CN)',
    title_hi: 'Sales Return aur Credit Note (CN) kaise banayein',
    summary: 'Record returned medicines (damage, expiry, or excess supply) and credit the buyer’s ledger cleanly.',
    appHash: '#/returns',
    screenshot: './screens/home-overview.webp',
    screenshotCaption: 'Returns & Credit Notes automatically adjust stock and reduce the party’s outstanding balance.',
    keywords: ['return', 'sales return', 'credit note', 'cn', 'expiry return', 'damage', 'refund', 'credit'],
    steps: [
      'Open Returns (or Credit / Debit Notes) from the main menu in Ikai.',
      'Select the Customer (Party) and pick the original Sales Invoice the items came from.',
      'Choose the returned item(s), batch number, quantity, and return reason (saleable stock vs. expired/damaged).',
      'Review the GST tax reversal and Credit Note total, then click Issue Credit Note.',
      'Share the Credit Note PDF on WhatsApp. The buyer’s ledger balance reduces immediately, and saleable returns go back into batch stock.'
    ],
    tip: 'Use Returns when physical goods come back; use Credit / Debit Notes (#/credit-debit-note) for rate differences or post-sale discounts without stock movement.'
  },
  {
    id: 'delivery-challan',
    category: 'Billing',
    title: 'How to create a Delivery Challan and convert it into an Invoice',
    title_hi: 'Delivery Challan kaise banayein aur usse Bill mein kaise badlein',
    summary: 'Dispatch stock first on a Challan (for hospitals, doctors, or branch transfers) and bill later in one click.',
    appHash: '#/sales/challan',
    screenshot: './screens/ctrl-p-whatsapp.webp',
    screenshotCaption: 'Create a Delivery Challan to dispatch goods now and convert to a GST Invoice later.',
    keywords: ['challan', 'delivery challan', 'dc', 'dispatch', 'convert to bill', 'convert to invoice'],
    steps: [
      'Go to Sales → Delivery Challan from the left menu.',
      'Select the Party and add items with batch and quantity, then click Save Challan.',
      'Print or share the Delivery Challan PDF with your dispatch boy or buyer.',
      'When ready to bill, open the pending Challan and click Convert to Sales Invoice — all items and batches copy over automatically without re-typing.'
    ],
    tip: 'A Delivery Challan moves stock out of your godown without raising a GST liability until you convert it to a Sales Invoice.'
  },
  {
    id: 'sales-order',
    category: 'Billing',
    title: 'How to create a Sales Order (SO) or paste a WhatsApp order',
    title_hi: 'Sales Order (SO) kaise banayein ya WhatsApp order paste karein',
    summary: 'Turn phone calls, WhatsApp messages, or handwritten order photos into structured Sales Orders ready for billing.',
    appHash: '#/sales/sales-order',
    screenshot: './screens/home-overview.webp',
    screenshotCaption: 'Paste WhatsApp text or upload a photo to build a clean Sales Order draft in seconds.',
    keywords: ['sales order', 'so', 'order', 'whatsapp order', 'draft', 'paste order', 'photo order'],
    steps: [
      'Go to Sales → Sales Order from the left menu.',
      'Select the Party, then either search items manually OR paste their WhatsApp order message / upload a photo of a handwritten list.',
      'Review matched items, pack sizes, and quantities, then click Save Sales Order.',
      'When stock is packed for dispatch, open the Sales Order and convert it directly into a GST Sales Invoice or Delivery Challan.'
    ],
    tip: 'A Sales Order reserves demand and lets you track pending/backordered items without changing stock or party balance until billed.'
  },
  {
    id: 'purchase-flow',
    category: 'Purchase',
    title: 'Purchase Order (PO) vs. GRN vs. Purchase Invoice — what’s the difference?',
    title_hi: 'Purchase Order (PO), GRN aur Purchase Bill mein kya farq hai?',
    summary: 'Understand when to use a PO, Goods Receipt (GRN), and Purchase Invoice, and how to enter supplier bills in Ikai.',
    appHash: '#/purchase/supplier-invoice',
    screenshot: './screens/stock-cleanup.webp',
    screenshotCaption: 'Enter supplier Purchase Invoices to add batch stock, expiry, MRP, and supplier ledger balance in one step.',
    keywords: ['purchase', 'purchase order', 'po', 'purchase invoice', 'supplier invoice', 'grn', 'difference', 'diff', 'buying', 'inward'],
    steps: [
      'Purchase Order (PO) (#/purchase/purchase-order): A request you send to your supplier asking for stock. It does NOT change your stock or accounts.',
      'Goods Receipt / GRN (#/purchase/grn): Optional godown step when boxes physically arrive before the supplier’s final GST bill comes in. Adds physical batch stock.',
      'Purchase Invoice / Supplier Bill (#/purchase/supplier-invoice): The official GST bill from your supplier. Adds batch stock (with expiry, purchase rate, MRP), records Input GST (ITC), and updates the supplier’s ledger payable.',
      'To record a Purchase directly: Go to Purchase → Supplier Invoice, pick the Supplier, enter bill number & date, add items with Batch, Expiry, Qty, Free qty, Rate, and MRP (or scan the bill photo), and click Save.'
    ],
    tip: 'Most pharma counters go straight to Purchase → Supplier Invoice when goods arrive with the bill. Use PO only when sending formal orders to companies or C&F agents.'
  },
  {
    id: 'purchase-return-dn',
    category: 'Purchase',
    title: 'How to do a Purchase Return / Debit Note (DN) to a supplier',
    title_hi: 'Supplier ko Purchase Return / Debit Note (DN) kaise bhejein',
    summary: 'Send back expired, near-expiry, or damaged stock to your supplier and claim credit in your supplier ledger.',
    appHash: '#/returns',
    screenshot: './screens/stock-cleanup.webp',
    screenshotCaption: 'Send back expired or damaged batches and keep supplier payables accurate.',
    keywords: ['purchase return', 'debit note', 'dn', 'supplier return', 'expiry claim', 'return to supplier'],
    steps: [
      'Open Returns (or Credit / Debit Notes) and switch to Purchase Return / Debit Note.',
      'Select the Supplier and pick the original Purchase Invoice and batch being returned.',
      'Enter the return quantity (and free quantity if applicable) and choose the reason (Expired, Near-Expiry, Damaged, or Rate Difference).',
      'Save and share the Debit Note PDF with your supplier or C&F agent on WhatsApp to track credit settlement.'
    ],
    tip: 'Use the Near-Expiry (<90 days) list in Inventory to catch returnable batches before the supplier’s return window closes.'
  },
  {
    id: 'record-receipt-payment',
    category: 'Collections',
    title: 'How to record a Customer Receipt or Supplier Payment',
    title_hi: 'Customer se aaya paisa (Receipt) ya Supplier Payment kaise enter karein',
    summary: 'Log cash, UPI, NEFT, or cheque receipts so party balances and WhatsApp statements stay 100% up to date.',
    appHash: '#/payment/payment-entry',
    screenshot: './screens/todays-collections.webp',
    screenshotCaption: 'Recording a receipt immediately updates the party’s balance and lets you send a receipt confirmation on WhatsApp.',
    keywords: ['receipt', 'payment', 'cash', 'upi', 'cheque', 'neft', 'receive money', 'pay supplier', 'entry'],
    steps: [
      'For money received from a buyer: Go to Payments → Payment Entry (Receipt), select the Customer, enter Amount and Mode (Cash, UPI, Bank, Cheque), and click Save.',
      'Optionally allocate the receipt against specific unpaid invoices, or keep it on-account.',
      'For money paid to a supplier: Go to Payments → Supplier Payment, pick the Supplier, enter amount & bank/mode, and save.',
      'Tap Share Receipt on WhatsApp to send instant confirmation to the party.'
    ],
    tip: 'If you still enter receipts in Tally, wait for the next 15-minute sync so you don’t double-enter the same receipt.'
  },
  {
    id: 'troubleshoot-ctrl-p-printer',
    category: 'Troubleshooting',
    title: '“Ikai WhatsApp” printer not showing on Ctrl+P — how to fix',
    title_hi: 'Ctrl+P dabane par “Ikai WhatsApp” printer nahi dikh raha — kaise theek karein',
    summary: 'Quick fixes when the Ikai WhatsApp virtual printer is missing or does not open WhatsApp after printing.',
    appHash: '#/master/data-migration?tab=sync',
    keywords: ['printer', 'ctrl+p', 'not showing', 'missing printer', 'whatsapp printer', 'not opening', 'print issue', 'fix', 'troubleshoot'],
    steps: [
      'Make sure the Ikai Desktop App is installed on the same Windows PC where you run Marg, Tally, or Busy (download from app.getikai.com/downloads/Ikai-Setup.exe).',
      'Re-run Ikai-Setup.exe and verify that "WhatsApp Bill Printer" is checked during installation — this safely repairs the printer driver without losing any data.',
      'Check the Windows system tray (bottom-right near the clock) to confirm the Ikai icon is running and signed in.',
      'If WhatsApp does not open automatically after printing, make sure WhatsApp Desktop or WhatsApp Web is logged in on that PC, then try Ctrl+P again.'
    ],
    tip: 'Do not set "Ikai WhatsApp" as your default Windows printer if you also print paper bills — pick it only when you want to send a bill on WhatsApp.'
  },
  {
    id: 'troubleshoot-sync-not-updating',
    category: 'Troubleshooting',
    title: 'Marg or Tally data not syncing every 15 minutes — how to fix',
    title_hi: 'Marg ya Tally ka data sync nahi ho raha — kaise theek karein',
    summary: 'Resolve delayed sync, offline indicators, or missing recent bills from Marg ERP or TallyPrime.',
    appHash: '#/master/data-migration?tab=sync',
    keywords: ['sync', 'not syncing', 'offline', 'delayed', 'missing bills', 'marg sync', 'tally sync', '15 min', 'troubleshoot', 'fix'],
    steps: [
      'Check that your billing PC has an active internet connection and the Ikai Desktop App is running in the Windows system tray.',
      'Open Masters & Settings → Data Sync in Ikai to check the "Last synced" timestamp and any folder warning.',
      'If you moved your Marg or Tally company folder or started a new Financial Year folder, open the Ikai Desktop App settings and click "Change folder" to point to the active folder.',
      'Click "Sync Now" to trigger an immediate sync. After a long offline break, give it 1–2 minutes to finish before checking recent bills.'
    ],
    tip: 'Tally does not need to stay open for sync to work, as long as the Windows PC is powered on and connected to the internet.'
  },
  {
    id: 'troubleshoot-print-layout',
    category: 'Troubleshooting',
    title: 'Invoice PDF or thermal print cut off / logo missing — how to fix',
    title_hi: 'Bill print cut ho raha hai ya logo nahi aa raha — kaise theek karein',
    summary: 'Fix paper size mismatches (A4, A5, Thermal), cut-off margins, or missing company logos on printed bills.',
    appHash: '#/master/company',
    keywords: ['print', 'layout', 'cut off', 'thermal', 'a4', 'a5', 'logo', 'pdf', 'margin', 'scale', 'troubleshoot'],
    steps: [
      'In your browser or PDF print dialog, set Scale to "100%" (or "Fit to printable area") and set Margins to "Default" — avoid "None" or custom zoom.',
      'Match the paper size in the printer dialog to the paper loaded in your printer (A4, A5, or Thermal 80mm / 58mm).',
      'If your company logo is missing on invoices, open Masters & Settings → Company and re-upload a clean PNG or JPG logo (under 500 KB) and click Save.',
      'If print preview does not load, refresh the page or download the PDF first and print from your PDF viewer.'
    ],
    tip: 'Always print one test bill after changing printer or paper size before peak counter hours.'
  },
  {
    id: 'troubleshoot-login-access',
    category: 'Troubleshooting',
    title: 'Can’t log in, OTP not arriving, or “Access Denied” — how to fix',
    title_hi: 'Login nahi ho raha, OTP nahi aa raha, ya Access Denied dikh raha hai',
    summary: 'Step-by-step recovery for login errors, expired sessions, missing OTPs, and staff permission blocks.',
    appHash: '#/home',
    keywords: ['login', 'password', 'otp', 'access denied', 'permission', 'locked', 'session expired', 'cannot login', 'troubleshoot'],
    steps: [
      'Double-check your registered mobile number or email (ensure Caps Lock is off if using a password) and click "Forgot Password" if needed.',
      'If you see "Session expired", simply log in again — Ikai signs out inactive sessions automatically to protect your business data.',
      'If a staff member sees "Access Denied" on a screen (like Reports or Settings), ask your Admin to enable that permission under Masters & Settings → Users & Roles.',
      'If the page stays blank or keeps logging you out, clear browser cookies/cache for app.getikai.com or try Chrome in normal mode (with cookies enabled).'
    ],
    tip: 'Still stuck? Tap WhatsApp Support (+91 78388 54327) with a screenshot of the message and your registered mobile number.'
  },
  {
    id: 'company-profile-gst-bank',
    category: 'Settings',
    title: 'How to set up Company Profile, GSTIN, Bank / UPI QR & Logo',
    title_hi: 'Company Profile, GSTIN, Bank / UPI QR aur Logo kaise set karein',
    summary: 'Configure the business name, address, GSTIN, Drug Licence, logo, and UPI/bank details printed on every bill.',
    appHash: '#/master/company',
    keywords: ['company', 'profile', 'gstin', 'bank', 'upi', 'qr', 'logo', 'drug licence', 'dl', 'address', 'settings', 'terms'],
    steps: [
      'Go to Masters & Settings → Company from the left menu.',
      'Fill in your Legal/Trade Name, complete address with State & PIN code (used to auto-detect CGST+SGST vs. IGST), GSTIN, and Drug Licence numbers.',
      'Add your Bank Account (Account No., IFSC, Bank Name) and UPI ID so every sales invoice PDF includes a 1-tap UPI payment QR for faster collections.',
      'Upload your company logo (PNG/JPG) and enter default invoice Terms & Conditions, then click Save.'
    ],
    tip: 'Double-check your registered State in Company Profile — Ikai uses it to automatically decide intra-state (CGST+SGST) vs. inter-state (IGST) tax.'
  },
  {
    id: 'team-users-roles',
    category: 'Settings',
    title: 'How to add staff members and control permissions (Roles)',
    title_hi: 'Staff (Users) kaise add karein aur unke permissions / roles kaise set karein',
    summary: 'Give operators, salesmen, and accountants their own logins with exact screen-level access.',
    appHash: '#/master/users',
    keywords: ['user', 'staff', 'team', 'role', 'permission', 'admin', 'salesman', 'operator', 'accountant', 'deactivate', 'revoke'],
    steps: [
      'Go to Masters & Settings → Users & Roles (Admin access required).',
      'Click Add User and enter the staff member’s name, mobile number/email, and assign a Role (Admin, Manager, Billing Operator, Salesperson, or Accountant).',
      'Review what the role can access — for example, letting billing operators create invoices while keeping profit margins, settings, or deletions restricted to Admin.',
      'If a staff member leaves your firm, click Deactivate / Revoke Access immediately instead of deleting them so all past bill history stays intact.'
    ],
    tip: 'Never share one Admin login across the whole counter — individual logins let you see who created or edited each bill.'
  },
  {
    id: 'einvoice-eway-bill',
    category: 'GST & Reports',
    title: 'How to generate E-Invoice (IRN + QR) and E-Way Bill',
    title_hi: 'E-Invoice (IRN + QR) aur E-Way Bill kaise banayein',
    summary: 'Generate GST-compliant IRN QR codes and E-Way Bills directly from your sales invoices in one click.',
    appHash: '#/gst',
    keywords: ['e-invoice', 'einvoice', 'irn', 'e-way', 'eway', 'eway bill', 'qr', '50000', 'compliance', 'gst'],
    steps: [
      'Make sure both your Company GSTIN and the Buyer’s GSTIN + PIN code are filled in accurately, and items have valid HSN codes.',
      'Create and save your GST Sales Invoice as usual.',
      'Open the saved invoice and click "Generate E-Invoice (IRN)" or "Generate E-Way Bill" (for dispatches above ₹50,000, enter transporter/vehicle details).',
      'Once generated, the official IRN & signed QR code appear automatically on the invoice PDF ready for print or WhatsApp.'
    ],
    tip: '1-click E-Invoice & E-Way Bill is available as an optional Compliance Add-on (+₹299/month per branch).'
  },
  {
    id: 'gst-reports-gstr1',
    category: 'GST & Reports',
    title: 'How to download GSTR-1, GSTR-3B, and HSN Summary for your CA',
    title_hi: 'CA ke liye GSTR-1, GSTR-3B aur HSN Summary kaise download karein',
    summary: 'Export clean monthly or quarterly GST filing reports (Excel / JSON) without manual spreadsheet work.',
    appHash: '#/gst',
    keywords: ['gstr-1', 'gstr1', 'gstr-3b', 'gstr3b', 'hsn', 'gst report', 'ca', 'filing', 'tax', 'export', 'json', 'excel'],
    steps: [
      'Open GST / Reports from the left menu in Ikai.',
      'Choose the report you need: GSTR-1 (B2B, B2C, Credit/Debit Notes), HSN Summary, or GSTR-3B summary.',
      'Select the filing month or quarter and review any highlighted warnings (such as missing party GSTIN or HSN code).',
      'Click Export (Excel or GSTR-1 JSON) and share the file directly with your CA on WhatsApp.'
    ],
    tip: 'If you also use Marg and Tally, run Marg ↔ Tally Reconciliation first so your GSTR-1 matches your accountant’s books before filing.'
  },
  {
    id: 'sales-stock-reports',
    category: 'GST & Reports',
    title: 'How to view Sales, Stock Valuation, and Near-Expiry reports',
    title_hi: 'Sales, Stock Valuation aur Near-Expiry reports kaise dekhein',
    summary: 'Track daily/monthly sales, party-wise buying, inventory value, and batches expiring in the next 90 days.',
    appHash: '#/reports',
    keywords: ['report', 'sales report', 'stock report', 'valuation', 'expiry report', 'near expiry', 'outstanding report', 'aging', 'export'],
    steps: [
      'Open Reports from the left menu in Ikai.',
      'Pick the report category: Sales (daily, party-wise, product-wise), Stock (current stock, valuation, near-expiry <90 days), or Outstanding (receivables/payables aging).',
      'Filter by date range, party, category, or branch to narrow down the view.',
      'Click Export (Excel or PDF) to save or share the report with partners or staff.'
    ],
    tip: 'Check the Near-Expiry (<90 days) report every Monday so you can return slow-moving batches to suppliers before the return window closes.'
  },
  {
    id: 'pricing-trial-privacy-faq',
    category: 'FAQ',
    title: 'Pricing, Free Base Plan, 30-Day Pro Trial & Data Privacy FAQ',
    title_hi: 'Pricing, Free Base Plan, 30-Day Pro Trial aur Data Privacy FAQ',
    summary: 'Answers on what stays ₹0 forever, how the 30-day Pro trial works, multi-branch pricing, and party data privacy.',
    appHash: '#/home',
    keywords: ['pricing', 'price', 'free', 'base plan', 'pro', 'trial', 'privacy', 'private', 'data', 'safe', 'multi-branch', 'upgrade', 'faq', 'cost'],
    steps: [
      'Base Plan is ₹0 forever (no credit card, no expiry): includes unlimited GST billing, batch stock, party khata, and Ctrl+P WhatsApp bills.',
      '30 days of Ikai Pro are unlocked free automatically when you sign up — including 15-min Marg & Tally sync, 1-click Reconciliation, Collections queue, WhatsApp order parsing, and Customer KYC.',
      'After 30 days, continue on Ikai Pro for ₹399/month (billed annually at ₹4,788/year — 20% off) or ₹499/month per branch, or stay on the Free Base Plan with zero lock-in. Optional E-Invoice & E-Way Bill add-on is +₹299/month.',
      '100% Private Data: Ikai is never a B2B marketplace. Your buyers, rates, margins, and ledgers are strictly yours and are never shared with any other distributor or third party.'
    ],
    tip: 'You can keep using Marg or Tally alongside Ikai via 15-minute sync, or switch to Ikai as your full native ERP whenever you are ready.'
  }
];
