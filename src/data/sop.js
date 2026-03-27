export const SOP_CATEGORIES = ['All', 'Operations', 'Sales', 'Products', 'Logistics']

export const sopTopics = [
  // ── OPERATIONS ──────────────────────────────────────────────
  {
    id: '01',
    number: '01',
    title: 'Opening Matters',
    category: 'Operations',
    description: 'Getting the store ready before opening and closing procedures at end of shift.',
    summary: [
      'Arrive 15 mins before your shift to set up.',
      'Key passcode is 1486 — return key to keypad after entry.',
      'Burn incense at 2 points: entrance and back area.',
      'Lights: switch on from left to right, stop at R. Turn on all lighting points and check battery-operated lights.',
      'Aircon: turn on 2 cassette AC units (add workshop AC if needed).',
      'Audio: Crown on first, then Gemini. Adjust volume at Gemini Master knob.',
      'Charge the Hitpay terminal and confirm it is connected.',
      'Ensure pantry door stays closed and POS table is cleared.',
    ],
    closingPoints: [
      'Send a brief sales report to the staff chat at end of shift.',
      'For picked-up orders, note the order number in the special notes.',
      'Switch off all lights, aircon, and audio (Crown then Gemini).',
      'Clear trash if food is present; replace bin bags. Clean coffee machine.',
      'Place packed online orders outside the store and photograph.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Opening — Entering the store',
          steps: [
            'Find the locked keypad and enter passcode 1486.',
            'Once unlocked, place the key back into the keypad.',
          ],
        },
        {
          heading: 'Opening — Scents',
          steps: [
            'Burn incense to start the day.',
            'Set 2 scent points: one at the entrance, one at the back area.',
            'Light all Kungyokudo incense in their individual canisters.',
          ],
        },
        {
          heading: 'Opening — Lights',
          steps: [
            'Switch on main lights beside the door, from left to right, stopping at "R".',
            'Switch on all lighting points throughout the store.',
            'Check all battery-operated lights are on. If weak, charge them — charger is below POS.',
          ],
        },
        {
          heading: 'Opening — Aircon',
          steps: [
            'Turn on the 2 cassette AC units.',
            'If still not cool enough, turn on the AC above the workshop table.',
          ],
        },
        {
          heading: 'Opening — Audio',
          steps: [
            'Turn on Crown first, then Gemini.',
            'Select a playlist — you set the mood, but no full-on clubbing.',
            'Adjust volume using the Master knob on the Gemini.',
          ],
        },
        {
          heading: 'Opening — Other checks',
          steps: [
            'Place any external packages on the pantry table and note them in the closing sales report.',
            'Charge the Hitpay terminal and confirm it is on and connected.',
            'Ensure pantry door is closed at all times.',
            'Clear POS table so it is ready for customers and packing.',
            'If dry cloths are on the window pane, fold and store under the sink.',
          ],
        },
        {
          heading: 'Closing — Sales Report',
          steps: [
            'Send a brief sales report to the staff chat at end of shift.',
            'Include: customer count (new vs. returning), notable conversations, items of interest, sales, and special notes.',
            'For orders picked up during shift, note the order number.',
          ],
        },
        {
          heading: 'Closing — Store shutdown',
          steps: [
            'Switch off all main lights and lighting points (especially Fores RIN battery lights).',
            'Turn off all aircon units.',
            'Turn off audio: Crown then Gemini.',
            'Stop charging the Hitpay terminal and turn it off.',
            'Clear pantry trash if food is present. Replace bin bag. Clean coffee machine. Wash cups and cloths.',
            'Hang wet cloths on the window pane to dry.',
            'Place any packed online orders outside the store. Photograph them.',
          ],
        },
      ],
    },
  },
  {
    id: '02',
    number: '02',
    title: 'Housekeeping Schedule',
    category: 'Operations',
    description: '4-week rotating cleaning schedule for surfaces, floors, furnishings, and glass.',
    summary: [
      'Week 1: Thu — Sweep/vacuum floor. Fri — Dust surfaces + wipe wooden furniture with damp cloth.',
      'Week 2: Sat — Sweep/vacuum floor. Sun — Dust + wipe glass surfaces (Glass Cleaner from pantry).',
      'Week 3: Thu — Dust + vacuum soft furnishings. Fri — Sweep/vacuum floor.',
      'Week 4: Sat — Dust + polish metal parts. Sun — Sweep/vacuum floor.',
      'Always photograph product placement before moving anything to clean.',
      'Cut more bubble wrap when running low. Clear trash if food is present.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Week 1',
          steps: [
            'Thursday: Sweep/Vacuum Floor.',
            'Friday: Dust surfaces + dust lightings. Wipe down wooden furniture with a slightly damp cloth. Photograph before moving anything.',
          ],
        },
        {
          heading: 'Week 2',
          steps: [
            'Saturday: Sweep/Vacuum Floor.',
            'Sunday: Dust surfaces + dust lightings. Wipe glass surfaces using glass cleaner (in pantry box labelled "Glass Cleaning"). Photograph before moving anything.',
          ],
        },
        {
          heading: 'Week 3',
          steps: [
            'Thursday: Dust surfaces + dust lightings. Vacuum soft furnishings.',
            'Friday: Sweep/Vacuum Floor.',
          ],
        },
        {
          heading: 'Week 4',
          steps: [
            'Saturday: Dust surfaces + dust lightings. Polish metal parts with metal polisher. Photograph before moving anything.',
            'Sunday: Sweep/Vacuum Floor.',
          ],
        },
        {
          heading: 'Ongoing tasks',
          steps: [
            'Bubble wrap: cut more whenever running low.',
            'Trash: clear if food is present or bin is full.',
          ],
        },
      ],
    },
  },
  {
    id: '03',
    number: '03',
    title: 'Using the Shopify POS',
    category: 'Operations',
    description: 'Step-by-step checkout procedure including customer profiles, discounts, and order notes.',
    summary: [
      'Key in all products first. Verify quantity and that Shopify price matches the price tag.',
      'Always add a customer profile — check if returning or new. Collect all 4 details: First name, Last name, Email, Phone.',
      'Ask if they accept marketing — if yes, tick "Accepts marketing".',
      'For existing customers, discreetly check their profile "tags" for discount codes (FF5, P5, IND5–IND20).',
      'Apply discounts per item, not as a blanket — no discount on storage or delivery fees.',
      'For future pickup or delivery, add a note and untick "Mark as fulfilled".',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Step 1 — Key in products',
          steps: [
            'Add all products to the cart.',
            'Verify quantity is correct.',
            'Ensure Shopify price matches the price tag.',
          ],
        },
        {
          heading: 'Step 2 — Add customer profile',
          steps: [
            'Check if the customer has shopped with us before.',
            'If returning: search by name and confirm the profile is correct.',
            'If new: collect First name, Last name, Email, and Phone number.',
            'Ask if they consent to mailing list — if yes, select "Accepts marketing".',
          ],
        },
        {
          heading: 'Step 3 — Check for discounts (discreetly)',
          steps: [
            'After adding profile to cart, tap the customer name to open their profile.',
            'Scroll to the "Tags" section.',
            'Check for discount tags: FF5 / P5 / IND5 / IND10 / IND15 / IND20.',
            'Do not announce you are checking their discount eligibility.',
          ],
        },
        {
          heading: 'Step 4 — Apply discounts (if eligible)',
          steps: [
            'The discount % is the ending digit of the tag (e.g. IND5 = 5%, IND20 = 20%).',
            'Tap each product and select "Apply discount to item" — do not apply a blanket order discount.',
            'Never apply discounts to storage or delivery fees.',
          ],
        },
        {
          heading: 'Step 5 — Orders for future pickup or delivery',
          steps: [
            'Add a note to the order with estimated pickup or delivery date.',
            'If only some items apply, specify which ones.',
            'Remember to untick "Mark as fulfilled".',
          ],
        },
      ],
    },
  },
  {
    id: '07',
    number: '07',
    title: 'Using Hitpay Terminal',
    category: 'Operations',
    description: 'How to process credit card payments using the Hitpay WisePad3 terminal.',
    summary: [
      'In Shopify, select "Hitpay Credit Card" at checkout.',
      'Open the Hitpay app on the store iPad — confirm it is connected to the WisePad3 terminal.',
      'Key in the exact payment amount from Shopify POS on the Hitpay home screen.',
      'Add order info: tap More Actions → Add Description → enter Order Number and Customer Name.',
      'WisePad3 will show "Tap to Pay" — let the customer tap their card.',
      'After payment, go back to Shopify and manually mark the order as paid.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Steps',
          steps: [
            'In Shopify POS, select "Hitpay Credit Card" at the payment screen.',
            'Open the Hitpay app on the store iPad.',
            'Tap Settings — confirm the terminal shows "Successfully Connected".',
            'Tap the Home tab and key in the correct payment amount from Shopify.',
            'Tap More Actions → Add Description → enter the Order Number and Customer Name.',
            'The WisePad3 terminal will light up and display "Tap to Pay".',
            'Allow the customer to tap their card on the terminal.',
            'After payment completes, return to Shopify and mark the order as paid manually.',
          ],
        },
      ],
    },
  },
  {
    id: '21',
    number: '21',
    title: 'How to Measure Products',
    category: 'Operations',
    description: 'Measurement standards and formatting for all product types.',
    summary: [
      'Always measure in cm. Format: L x D x H cm.',
      'Abbreviations: L = Length, D = Depth, H = Height, SH = Seat Height (floor to seat), Ø = Circumference.',
      'For chairs, add seat height: L x D x H x SH cm.',
      'For circular items: Ø x H cm. If opening is smaller: Ø x H cm / Mouth Ø cm.',
      'Round decimals up or down — keep 0.5 cm as-is.',
      'For sets, measure each component separately and label.',
      'For extendable items, measure shortest and longest. For items that open/close, measure both states.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Formatting rules',
          steps: [
            'Always measure in centimetres.',
            'Standard format: L x D x H cm.',
            'Chairs: L x D x H x SH cm (SH = seat height from floor).',
            'Circular items: Ø x H cm.',
            'Circular with smaller mouth: Ø x H cm / Mouth Ø cm.',
            'Round decimals to nearest whole number. Keep 0.5 cm as-is.',
          ],
        },
        {
          heading: 'Special cases',
          steps: [
            'Sets (e.g. tea set): measure each component individually and label it.',
            'Extendable items: measure shortest and longest — format H00(Shortest)~00(Longest) cm.',
            'Items that open/close: measure and record both open and closed dimensions.',
          ],
        },
      ],
    },
  },
  {
    id: '24',
    number: '24',
    title: 'Using the Niimbot',
    category: 'Operations',
    description: 'How to print product labels using the Niimbot label printer.',
    summary: [
      'Niimbot printer is under the pantry table near the window.',
      'Select the correct label size and finish (clear or opaque white).',
      'Load labels with sticker side facing down. Tighten both sides to secure.',
      'Open Niimbot app on the store iPad and connect to the printer.',
      'Create a new label artwork; delete existing elements. Rotate artboard if printing portrait.',
      'Labels are saved in the "Collections" folder. Do a test print before batch printing.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Steps',
          steps: [
            'Locate the Niimbot printer — under the pantry table near the window.',
            'Select the correct label size and finish (clear or opaque white).',
            'Load labels with sticker side facing down; tighten both sides.',
            'Open the Niimbot app on the store iPad and connect the printer.',
            'Create a new label artwork, delete all existing elements. Rotate artboard if printing in portrait orientation.',
            'Find artwork in the "Collections" folder.',
            'Do a test print before bulk printing.',
            'Adjust "print density" to control darkness of blacks.',
          ],
        },
      ],
    },
  },
  {
    id: '26',
    number: '26',
    title: 'Price Tags',
    category: 'Operations',
    description: 'How to correctly display price tags on items in the store.',
    summary: [
      'Hang price tags where possible using hanging string — this is the preferred method.',
      'Use plastic tags when hanging is not possible.',
      'For below eye-level placement, lay plastic tags flat (lying down).',
      'For above eye-level placement, stand plastic tags upright.',
      'Never stick price tag labels directly onto product surfaces — it can damage the finish.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Methods',
          steps: [
            'Always hang tags using a string if a hanging point is available.',
            'Use a plastic holder when hanging is not possible.',
            'Below eye-level: lay the plastic tag flat (lying down).',
            'Above eye-level: stand the plastic tag upright.',
            'Never stick labels directly onto product surfaces.',
          ],
        },
      ],
    },
  },

  // ── SALES ──────────────────────────────────────────────────
  {
    id: '06',
    number: '06',
    title: 'Payment Method',
    category: 'Sales',
    description: 'Payment priority order for local and international customers by spend amount.',
    summary: [
      'Local customers under $1,000: 1) PayNow, 2) Cash (transfer to Aa PayNow QR), 3) Credit card — NO AMEX.',
      'Local customers over $1,000: 1) PayNow, 2) Credit card — NO AMEX.',
      'International customers under $1,000: 1) Cash (transfer to Aa PayNow QR), 2) Credit card — NO AMEX.',
      'International customers over $1,000: 1) PayNow, 2) Credit card — NO AMEX.',
      'For cash payments, transfer the amount to Aa\'s PayNow QR immediately.',
    ],
    content: {
      type: 'table',
      note: 'AMEX is never accepted. Always follow the priority order below.',
      tableData: {
        headers: ['Customer Type', 'Spend', 'Priority Order'],
        rows: [
          ['Local', 'Below $1,000', '1. PayNow\n2. Cash (transfer to Aa PayNow QR)\n3. Credit card — NO AMEX'],
          ['Local', 'Above $1,000', '1. PayNow\n2. Credit card — NO AMEX'],
          ['International', 'Below $1,000', '1. Cash (transfer to Aa PayNow QR)\n2. Credit card — NO AMEX'],
          ['International', 'Above $1,000', '1. PayNow\n2. Credit card — NO AMEX'],
        ],
      },
    },
  },
  {
    id: '08',
    number: '08',
    title: 'Gift Cards',
    category: 'Sales',
    description: 'How to sell and redeem Aa gift cards.',
    summary: [
      'Two denominations: $50 and $100. Valid for 1 year from purchase date.',
      'Cards are stored under the POS. Pack in an Aa envelope.',
      'When selling: write expiry date on the back in black pen. Note the gift code in the order notes.',
      'Redemption: redeemable in-store and online. Remaining balance carries over within the year.',
      'When redeeming in Shopify: tap "Gift card" → "Redeem" → enter the gift code.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Selling a Gift Card',
          steps: [
            'Retrieve gift card from under the POS — ensure you take the correct denomination ($50 or $100).',
            'Check out as per usual SOP.',
            'In the order note, record the gift code number. Format: $50 — XXXX / $100 — XXXX.',
            'Write the expiry date on the back in black pen (1 year from purchase date).',
            'Pack the gift card in an Aa envelope.',
            'Inform customer: valid 1 year, redeemable in-store and online, balance carries over.',
          ],
        },
        {
          heading: 'Redeeming a Gift Card',
          steps: [
            'Check out as per usual SOP.',
            'At payment, tap "Gift card".',
            'Tap "Redeem" and enter the gift code (scan barcode or type manually).',
          ],
        },
      ],
    },
  },
  {
    id: '09',
    number: '09',
    title: 'Discounts',
    category: 'Sales',
    description: 'Discount eligibility rules, profile-based codes, and how to apply and record discounts.',
    summary: [
      'Only offer discounts when it helps close a sale — not at the start of a conversation.',
      'Profile tags: IND5/IND10/P5 = 5–10%. FF5/STAFF = Friends & Family / Staff (20%).',
      'Discretionary (5–10%): buying multiple pieces, breaking a pair/set, or sealing a deal with a serious buyer.',
      'No discounts on: new arrivals / latest shipment, items under $100, or reduced-pricing items.',
      'If customer demands freebies or 10–20% discounts, be firm and polite — do not negotiate.',
      'Record any discount in the Sales Report: order number, % given, reason.',
    ],
    content: {
      type: 'table',
      note: 'No discounts should be offered if the product is already on reduced pricing.',
      sections: [
        {
          heading: 'Profile-Based Discount Tags',
          tableData: {
            headers: ['Tag', 'Discount', 'Notes'],
            rows: [
              ['P5 / FF5', '5%', 'Regulars and Friends & Family'],
              ['IND5', '5%', 'Industry — $1 to $9,999.99'],
              ['IND10', '10%', 'Industry — $10,000 to $19,999.99'],
              ['IND15', '15%', 'Industry — $20,000 to $34,999.99'],
              ['IND20', '20%', 'Industry — $35,000+'],
              ['STAFF', '20%', 'Staff purchases'],
            ],
          },
        },
      ],
      callouts: [
        'New industry clients must email before their first purchase — no discount on first purchase.',
        'Industry rates are renewed yearly and subject to approval.',
        'Never discount items already on reduced pricing.',
      ],
    },
  },
  {
    id: '17',
    number: '17',
    title: 'Display Pieces & Preorders',
    category: 'Sales',
    description: 'Rules for selling display pieces and managing preorder expectations.',
    summary: [
      'Display pieces can only be sold if the evergreen item has been discontinued.',
      'Display pieces are in-store only — customers inspect before buying. Not available online.',
      'Up to 20% discount on display pieces only if a visible scratch or damage is present.',
      'Do not sell display pieces for items that can be restocked — offer a preorder instead.',
      'When quoting preorder arrival: always use vague timing e.g. "around August", never a specific week.',
      'Record order number and any discount reason in the Sales Report.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Rules',
          steps: [
            'Display pieces can only be sold once the evergreen item is discontinued.',
            'In-store only — customers must inspect the item before purchasing.',
            'Discount of up to 20% applies only if a scratch is present — scale the % to severity. Check with the team if unsure.',
            'Do not sell display pieces for restockable evergreen items. Offer preorder instead.',
          ],
        },
        {
          heading: 'Preorder communication',
          steps: [
            'Give a vague ETA: "It will arrive in August" not "It will arrive the second week of August".',
            'Inform customers that shipment delays are possible and cannot always be predicted.',
          ],
        },
        {
          heading: 'Record-keeping',
          steps: [
            'Note the order number in the Sales Report.',
            'Mention if a discount was given and why.',
          ],
        },
      ],
    },
  },
  {
    id: '19',
    number: '19',
    title: 'Personal Shopper',
    category: 'Sales',
    description: 'How to handle customers requesting specific sourced pieces through the personal shopper service.',
    summary: [
      'Recommend to customers who cannot find a specific item in-store.',
      'Submit all requests via the webstore form — you can fill it for the customer.',
      'Bryan manages all follow-up via email (images and dimensions are shared during sourcing trips).',
      'Once confirmed: 70% non-refundable deposit upfront. Remaining 30% before delivery. Credit card = 100% upfront.',
      'Shipping fee is included in the quotation unless otherwise stated.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Price ranges by category',
          tableData: {
            headers: ['Category', 'Price Range'],
            rows: [
              ['Dining chairs', '$300 and above (per piece)'],
              ['Dining tables', '$2,000 and above'],
              ['Sideboards', '$2,500 and above'],
              ['Bookshelves', '$2,000 and above'],
              ['Floorlamps', '$1,000 and above'],
              ['Collector pieces', 'Based on market price'],
            ],
          },
        },
        {
          heading: 'Process',
          steps: [
            'Submit a Personal Shopper request via the webstore form (fill for the customer or let them do it).',
            'Bryan will contact the customer by email and share options from sourcing trips.',
            'Multiple options presented initially, then narrowed down.',
            'Once confirmed: 70% non-refundable deposit. 30% balance before delivery. Credit card = 100% upfront.',
            'Shipping fee included in quotation unless otherwise stated.',
          ],
        },
      ],
    },
  },
  {
    id: '25',
    number: '25',
    title: 'Exchanges',
    category: 'Sales',
    description: 'Exchange policy — eligibility, processing, and record-keeping.',
    summary: [
      'Exchanges only for evergreen items. No refunds. No store credit.',
      'Item must be in original packaging, unused, with all components present.',
      'Customer must present original receipt. Within 14 days of purchase.',
      'Exchange for equal or higher value only. If higher, customer pays the difference.',
      'One-time only per transaction — no further exchanges after.',
      'Record: inform Reihan, add note in Shopify order, mention in Sales Report.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Eligibility check',
          steps: [
            'Evergreen items only — vintage items are not eligible.',
            'Item must be in original packaging and unused condition with all components.',
            'Customer must present original purchase receipt.',
            'Purchase must be within 14 days.',
            'Exchange must be for an item of equal or higher value.',
          ],
        },
        {
          heading: 'Processing — equal value',
          steps: [
            'Photograph both the original and the new item(s). Note the SKUs.',
            'Inform customer this is a one-time exchange — no further exchanges on this purchase.',
            'Inform Reihan of the original order number and exchanged items list.',
            'Add a note to the Shopify order with reason and items exchanged.',
            'Mention in the Sales Report.',
          ],
        },
        {
          heading: 'Processing — higher value',
          steps: [
            'Photograph both items and note the SKUs.',
            'Key in all the new items. Manually calculate the difference.',
            'Ask customer to pay the difference. An edited invoice will be sent within 2 days.',
            'Inform Reihan. Add note to Shopify. Mention in Sales Report.',
          ],
        },
      ],
    },
  },

  // ── PRODUCTS ───────────────────────────────────────────────
  {
    id: '10',
    number: '10',
    title: 'Moving Units',
    category: 'Products',
    description: 'What Moving Units is, how to handle customer enquiries, deposits, and dos & don\'ts.',
    summary: [
      'Moving Units = refurbished USM Haller structural parts (Japan) + brand new Konektra panels (Germany).',
      'Always refer to them as "Moving Units" — never "USM".',
      'Lead time: 2–3 months if parts are not in stock.',
      'Deposits: 70% non-refundable upfront. 30% before delivery. Credit card = 100% upfront.',
      'Color availability is via email quotation only — ask customer for top 3 color choices.',
      'When customer shows interest: fill in the Google form, share physical swatches, explain the system.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'What is Moving Units',
          steps: [
            'Refurbished USM Haller structural components (sourced from Japan) combined with brand new Konektra-compatible panels (Germany).',
            'Some colours/finishes are exclusive to Moving Units (e.g. Rust — not available from USM Haller).',
            'Most configurations are possible, except certain sizes and attachments.',
            'Many of Aa\'s own designs cannot be replicated at USM Haller.',
            'Lead time: 2–3 months if parts are not currently in stock.',
          ],
        },
        {
          heading: 'When a customer shows interest',
          steps: [
            'Understand what they want: existing Moving Units designs or custom configuration.',
            'Understand their familiarity with the system.',
            'Fill in the Google form with them, for them, or let them do it independently.',
            'Share physical swatches so they can view and feel the panels under warm and natural light.',
            'Response time may range from 1 hour to 1 week.',
            'Once confirmed: 70% non-refundable deposit. 30% before delivery from store. Credit card = 100% upfront.',
          ],
        },
        {
          heading: 'Dos & Don\'ts',
          steps: [
            'Always call the product "Moving Units" — never "USM".',
            'Color availability only via email quotation. Ask for top 3 color choices.',
          ],
        },
      ],
    },
  },
  {
    id: '11',
    number: '11',
    title: 'Blanks Project',
    category: 'Products',
    description: 'How to handle sales of the Ligne Roset Calin reupholstering programme.',
    summary: [
      'Blanks Project applies only to Ligne Roset Calin — an out-of-production model regularly sourced by Aa.',
      'Available configurations: 1P, 2P, with or without Ottoman.',
      'Production time: 2–3 weeks (fabric is pre-ordered).',
      'If stock available: 100% immediate payment after fabric selection.',
      'If no stock: 70% deposit. 30% before delivery. Credit card = 100% upfront.',
      'Do not process payment until fabric is confirmed.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Pricing (incl. fabric)',
          tableData: {
            headers: ['Item', 'SKU', 'Price'],
            rows: [
              ['Ligne Roset Calin 1P', 'BLANKS-LRC1', '$2,375'],
              ['Ligne Roset Calin 2P', 'BLANKS-LRC2', '$3,450'],
              ['Ligne Roset Ottoman', 'BLANKS-LRO', '$950'],
              ['Calin 1P with Ottoman', 'BLANKS-LRC1-SET', '$3,175'],
              ['Calin 2P with Ottoman', 'BLANKS-LRC2-SET', '$4,250'],
            ],
          },
        },
        {
          heading: 'Process',
          steps: [
            'Take down customer details or have them submit a Personal Shopper request online.',
            'Specify: 1P or 2P, with or without Ottoman.',
            'Do not process any payment at this stage.',
            'Share fabric swatches for discussion and selection.',
            'If stock is available: collect 100% immediate payment once fabric is selected.',
            'If no stock: 70% non-refundable deposit. 30% before delivery. Credit card = 100% upfront.',
          ],
        },
      ],
    },
  },
  {
    id: '12',
    number: '12',
    title: 'Sale of Sugy Clock',
    category: 'Products',
    description: 'Steps for selling Sugy clocks and demonstrating they are in working condition.',
    summary: [
      'Sugy clocks have no second hand — confirm working by watching the gears shift at the back.',
      'Before showing customer: remove battery, remove plastic film (do not discard), show gears moving.',
      'After demo: replace plastic film in original position, put batteries back.',
      'Advise customer to use cheap, non-rechargeable batteries — rechargeable ones can damage the mechanics.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Selling steps',
          steps: [
            'Remove the battery from the clock and remove the plastic film — do not throw the film away.',
            'Confirm the clock is working: look for gears shifting at the back (no second hand).',
            'Ensure the customer sees the clock working.',
            'Replace plastic film in original position, then put batteries back in.',
            'Advise customer: use cheap batteries — rechargeable/expensive ones can ruin the mechanics.',
          ],
        },
      ],
    },
  },
  {
    id: '13',
    number: '13',
    title: 'Sale of Washi Light',
    category: 'Products',
    description: 'Full sale procedure for washi paper lights including demo, bulbs, and post-sale communication.',
    summary: [
      'Provide complimentary bulbs (match type: E17, E27, or E14). For table/standing lights, include a converter plug.',
      'Discard existing Japanese bulbs from the box.',
      'Open shade and check for tears or holes with the customer before sealing the sale.',
      'For table/standing/battery lights: run a light test in front of the customer.',
      'No returns or exchanges on washi lights. Inform customer clearly.',
      'For all pendant lights: cut the Japanese adapter after checking (see SOP 14).',
      'Care: feather dust only.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'All washi lights',
          steps: [
            'Provide correct complimentary bulb (E17, E27, or E14 — try fitting if unsure).',
            'For table/standing lights, provide complimentary converter plug.',
            'Discard the Japanese bulbs that came in the box.',
            'Explain the box contents — the paper guide shows how to assemble. No force required.',
            'Customers must not use wet hands — shade is paper.',
            'Open the lampshade and check for tears or holes together with the customer.',
            'Confirm no returns or exchanges after this point. DM Aa for assembly issues.',
          ],
        },
        {
          heading: 'For table / standing / battery lights',
          steps: [
            'Run a light test with the complimentary bulb and converter plug.',
            'Ensure the customer sees it working.',
          ],
        },
        {
          heading: 'For pendant lights',
          steps: [
            'Ask if they require installation — if yes, refer to SOP 15 (Pendant Light Installation).',
            'After checking, cut the Japanese adapter (see SOP 14).',
          ],
        },
        {
          heading: 'For RIN series (handheld battery type)',
          steps: [
            'Open the lampshade and check for tears or holes with the customer.',
            'Pop in a store battery to do a light test.',
            'Confirm no returns or exchanges.',
          ],
        },
        {
          heading: 'Care instruction',
          steps: [
            'Feather dust only.',
          ],
        },
      ],
    },
  },
  {
    id: '14',
    number: '14',
    title: 'Removing Japanese Adapter',
    category: 'Products',
    description: 'How to cut the Japanese adapter from washi pendant lights before sale.',
    summary: [
      'Cut the Japanese adapter from all washi pendant lights after confirming the shade is in good condition.',
      'Do this in front of the customer — explain it is unnecessary in Singapore and contractors are hesitant to cut it themselves.',
      'Steps: tape the adapter securely, cut firmly with fabric scissors, check the cable ends are neat, discard the adapter.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Steps',
          steps: [
            'After inspecting the light shade with the customer, explain why the adapter needs to be removed (unnecessary in Singapore; contractors hesitant to cut it).',
            'Tape the adapter section securely.',
            'Using fabric scissors (near the Japanese adapter), cut firmly and cleanly.',
            'Check that the cable ends are neat.',
            'Discard the removed adapter.',
          ],
        },
      ],
    },
  },
  {
    id: '15',
    number: '15',
    title: 'Pendant Light Installation',
    category: 'Products',
    description: 'Installation service details, pricing, requirements, and post-sale communication.',
    summary: [
      'Installation service for in-store or Instagram DM purchases only — not applicable to online orders.',
      'Standard price: $100. Ceiling height 3.1–3.5m: $130.',
      'Requirements: ceiling below 3m and an existing lighting point.',
      'Bundle deal: buy lights + installation together = complimentary wire replacement. Hand to Jason for wire work.',
      'If purchased separately or already have their own wire: $18 extra for on-site wire replacement.',
      'Post-sale: check customer\'s preferred date and confirm via email once lighting partner availability is confirmed.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Pricing',
          tableData: {
            headers: ['Scenario', 'Price'],
            rows: [
              ['Standard installation (ceiling below 3m)', '$100'],
              ['Ceiling height 3.1–3.5m', '$130'],
              ['On-site wire replacement (if not bundled)', '$18 (paid directly to installer on day)'],
            ],
          },
        },
        {
          heading: 'Requirements',
          steps: [
            'Ceiling height must be below 3m (suitable for most HDBs and condos).',
            'An existing lighting point must be available.',
            'Service applies to hanging/pendant and ceiling lights only.',
            'In-store or Instagram DM purchases only — not for online purchases.',
          ],
        },
        {
          heading: 'Complimentary wire replacement (if bundled)',
          steps: [
            'Customers who buy lights + installation together do not need to carry the lights home.',
            'Hand the lights to Jason for wire replacement.',
            'Installation team will bring lights on the day of setup.',
            'Not eligible if lights, wires, or installation were purchased separately.',
          ],
        },
        {
          heading: 'After sale',
          steps: [
            'Ask for the customer\'s preferred date and time.',
            'Let them know we will confirm the installation date via email after checking with our lighting partner.',
          ],
        },
      ],
    },
  },
  {
    id: '16',
    number: '16',
    title: 'Sale of Incense Sampler',
    category: 'Products',
    description: 'How to pack and sell the Kungyokudo incense sampler programme.',
    summary: [
      'Incense samplers are in the BOH shelving.',
      'Each sampler = 5 sticks of one scent in a test tube with a labelled clear sticker.',
      'Stick the correct scent label onto the test tube before sale.',
      'Check out using the "sampler" variant — not a full box.',
      'If labels run low, print more from the Niimbot (see SOP 24).',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Steps',
          steps: [
            'Retrieve incense samplers from the BOH shelving.',
            'Find the clear scent labels. Stick the correct label onto the test tube.',
            'Verify: 5 sticks of the same scent in each tube, label is correct.',
            'Check out using the "sampler" variant in Shopify (not the full box variant).',
            'If labels are running low, print more using the Niimbot (SOP 24).',
          ],
        },
      ],
    },
  },
  {
    id: '18',
    number: '18',
    title: 'Sale of Furnitures',
    category: 'Products',
    description: 'Post-sale procedures for furniture — tagging, wrapping, visual merchandising, and warehouse.',
    summary: [
      'After any furniture sale, immediately place the "OOPS... SOLD" reserved tag on the item.',
      'Small/mid items: wrap and store in BOH after store hours. Darren moves to warehouse.',
      'Large items: tag in place until Darren can wrap and move. Bryan handles VM plan.',
      'All items: check fragile wrapping, check furniture stoppers, confirm lights come with converter plugs and are tested.',
      'Notify the staff chat in the Sales Report with a photo of the empty space.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Immediately after sale',
          steps: [
            'Place the "OOPS... SOLD" reserved plastic tag on the item(s).',
            'Inform the customer the item will stay on the floor until after the weekend — major VM shifts happen post-weekend.',
          ],
        },
        {
          heading: 'Small to mid-sized items (chairs, coat racks, stools, mirrors)',
          steps: [
            'After store hours or when no customers: remove item from shop floor.',
            'Clean and wrap securely — no holes in the wrapping.',
            'Write reservation details on a reservation label. Tape it visibly on the cling wrap.',
            'Place in BOH. Darren will move to warehouse.',
            'Photo the empty space; notify staff chat in the Sales Report.',
          ],
        },
        {
          heading: 'Large items (sofas, cabinets, dining tables)',
          steps: [
            'Tag in place immediately.',
            'Photo the empty space; notify staff chat.',
            'Darren schedules wrapping and moving to warehouse.',
          ],
        },
        {
          heading: 'All items — checks',
          steps: [
            'Ensure fragile items are properly wrapped with no dangling parts.',
            'Check furniture stoppers — replace if worn.',
            'All lights with electrical points must come with complimentary converter plugs. Do a light test.',
          ],
        },
      ],
    },
  },
  {
    id: '20',
    number: '20',
    title: 'Reupholstering & Swatches',
    category: 'Products',
    description: 'How to assist customers interested in reupholstering furniture pieces.',
    summary: [
      'Invite customer to sit in a well-lit area. Serve tea if appropriate.',
      'Bring out the fabric swatch box and walk them through options and price ranges.',
      'Note the material code(s) and take down their name and email.',
      'Inform them: we will reply within a week with total cost and estimated timing.',
      'All reupholstery is final — cannot be changed once fabric is confirmed with the supplier.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Steps',
          steps: [
            'Invite the customer to sit in a bright, well-lit area.',
            'Offer tea if the situation calls for it.',
            'Bring out the fabric swatch box. Walk through what is available and the price range.',
            'After selection, note the material code(s). Take their name and email.',
            'Inform them we will respond within a week with total cost and timing.',
            'Make clear: reupholstery cannot be changed once fabric is confirmed with the supplier.',
          ],
        },
      ],
    },
  },
  {
    id: '22',
    number: '22',
    title: 'General Care for Plants',
    category: 'Products',
    description: 'General care instructions for all plants sold in store.',
    summary: [
      'Low light plants: suitable for indoors with indirect light.',
      'Sun-loving plants: prefer sunlight or indirect bright light.',
      'Soil: general mix includes Pumice, Perlite, Orchiata Bark, Coco Chips. Arid mix adds Akadama and Kanuma.',
      'Fertiliser: Osmote added at planting. Add more every 6 months.',
      'Pests: if bugs appear, add Diatomaceous Earth (DE) every few days. Children and pet-safe.',
      'Watering: follow the watering tag that comes with each plant. Do not over-water.',
      'Questions: contact Darren on the staff chat. Note customer details and follow up by email.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Soil (Media)',
          steps: [
            'General media: Pumice stones, Perlite, Orchiata Bark, Coco Chips.',
            'Arid media: Akadama, Pumice, Kanuma stones.',
          ],
        },
        {
          heading: 'Light',
          steps: [
            'Low light plants: indoors with indirect light.',
            'Sun-loving plants: direct sunlight or indirect bright light.',
          ],
        },
        {
          heading: 'Fertiliser & Pests & Watering',
          steps: [
            'Osmote fertiliser added at planting — add more every 6 months.',
            'For bugs/ants: apply Diatomaceous Earth (DE) every few days. Safe for children and pets.',
            'Each plant comes with a watering guide tag. Follow it. Do not over-water.',
          ],
        },
        {
          heading: 'Questions',
          steps: [
            'If unsure, contact Darren on the staff chat.',
            'If Darren is unavailable, note customer\'s name and advise we will follow up by email.',
          ],
        },
      ],
    },
  },

  // ── LOGISTICS ──────────────────────────────────────────────
  {
    id: '04',
    number: '04',
    title: 'Shipping Fees',
    category: 'Logistics',
    description: 'Domestic shipping fee tiers based on item size and quantity.',
    summary: [
      '$7 — small objects (incense, vase, incense holder).',
      '$50 — single furniture piece fitting in 1 DHL size 8; or multiple small items in one trip.',
      '$85 — 2–4 pieces of furniture (e.g. 4 dining chairs, 1 desk that needs 2 people).',
      '$135 — bundle of 5–8 pieces (e.g. dining table + 4 chairs + 2 pendant lights).',
      '$155 — bundle of 5–8 pieces that may require assembly.',
      '$50–$155 — MOD Systems (inclusive of delivery and assembly; actual fee confirmed at order).',
      'Stairs add-on: $10–$20 per flight. Customer is invoiced after delivery — courier does not negotiate on-site.',
    ],
    content: {
      type: 'table',
      tableData: {
        headers: ['Tier', 'Fee', 'What it covers'],
        rows: [
          ['Small objects', '$7', 'Incense, 1 x vase, incense holder, etc.'],
          ['Single furniture', '$50', 'Fits in 1 DHL size 8. Multiple items if deliverable in a single trip.'],
          ['2–4 pieces', '$85', 'E.g. 4 dining chairs, 2 lounge chairs, or 1 desk requiring 2 people.'],
          ['5–8 large pieces', '$135', 'E.g. dining table + 4 chairs + 2 pendant lights + 4 vases.'],
          ['5–8 pieces w/ assembly', '$155', 'As above but items require assembly.'],
          ['MOD Systems', '$50–$155', 'Inclusive of delivery + assembly. Fee confirmed upon order.'],
          ['Stairs add-on', '$10–$20/flight', 'Charged after delivery. Invoice from Aa.'],
        ],
      },
    },
  },
  {
    id: '05',
    number: '05',
    title: 'Storage Fees',
    category: 'Logistics',
    description: 'Storage fee tiers for regular-priced, reduced-pricing, and MOD items.',
    summary: [
      'Regular-priced items: 1–3 months free. $50/month for 4–6 months. $100/month from 7 months.',
      'Reduced-pricing items (not for Partners or Industry discount): must be cleared within the week — no free storage. $50/month from month 1.',
      'MOD Systems: first 6 months free. $100/month from month 7.',
      'All items: maximum 1 year storage. After 1 year, item returned to sales floor and refunded when sold (refund excludes storage fees, delivery, and credit card charges).',
      'No storage for plants.',
    ],
    content: {
      type: 'table',
      sections: [
        {
          heading: 'Regular Priced Items',
          tableData: {
            headers: ['Duration', 'Fee'],
            rows: [
              ['1–3 months', 'Complimentary'],
              ['4–6 months', '$50/month'],
              ['7 months+', '$100/month'],
            ],
          },
        },
        {
          heading: 'Reduced Pricing Items',
          note: 'Must be cleared within the same week. Not applicable to Partners or Industry discounts.',
          tableData: {
            headers: ['Duration', 'Fee'],
            rows: [
              ['1–6 months', '$50/month'],
              ['7 months+', '$100/month'],
            ],
          },
        },
        {
          heading: 'MOD Systems',
          tableData: {
            headers: ['Duration', 'Fee'],
            rows: [
              ['First 6 months', 'Complimentary'],
              ['6 months+', '$100/month'],
            ],
          },
        },
      ],
      callouts: [
        'Maximum storage period is 1 year for all items.',
        'No storage offered for plants.',
        'After 1 year: item goes back to sales floor. Refund given only when sold (excludes storage fees, delivery, and credit card charges).',
      ],
    },
  },
  {
    id: '23',
    number: '23',
    title: 'Online Store Packing',
    category: 'Logistics',
    description: 'Packing procedure for online orders with delivery and self-collection.',
    summary: [
      'For all items: remove price tags. Wipe down bigger pieces. Apply metal polisher if needed.',
      'For lights with delivery: inspect shade (360° for holes), provide correct bulbs and converter plug, do light test.',
      'Pack in bubble wrap + cling wrap. Use DHL sleeves or boxes. Include 1 Aa greeting card.',
      'Print the delivery order (DO) and tape to exterior. Place outside store. Photo and notify staff chat.',
      'For self-collection lights: do not wrap. Wait for customer to inspect and light test in-store (see SOP 13).',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'For delivery',
          steps: [
            'Remove price tags from small vintage goods.',
            'Wipe down larger pieces. Apply metal polisher if needed.',
            'For lights: photograph shade at 360° to confirm no holes. Provide correct bulbs and converter plug (overseas orders: no converter). Do light test.',
            'Pack in bubble wrap and cling wrap. Slot into DHL sleeve or box. If it doesn\'t fit, wrap securely.',
            'Insert 1 Aa greeting card.',
            'Print the delivery order (DO) and tape securely to the exterior.',
            'Place outside the store for courier collection.',
            'Send a photo to the staff chat to confirm it is ready for collection.',
          ],
        },
        {
          heading: 'For self-collection',
          steps: [
            'Remove price tags. Wipe down and polish as needed.',
            'For lights: do NOT pre-wrap. Wait for customer to arrive — show washi paper and do light test (refer to SOP 13).',
            'Pack with bubble wrap and cling wrap. Write customer name and order number on tape and stick on the wrapping.',
            'Place in warehouse with details in the inventory checklist.',
            'Send photo to staff chat to confirm it is set aside.',
          ],
        },
      ],
    },
  },
  {
    id: '27',
    number: '27',
    title: 'Tapes, Labels and Boxes',
    category: 'Logistics',
    description: 'Colour codes for tape and round labels, and how to handle vintage goods with original boxes.',
    summary: [
      'Tape colours: Yellow = maintenance needed. Blue = for sale but in warehouse. Red = sold/reserved or sealing. White = general non-retail use.',
      'Round labels: Purple = 10% off. Green = 30% off. Brown = 50% off. Orange = 70% off. White = preorder (PO), style (A/B/C), or display only (DP).',
      'Stick tape on cling/bubble wrap only — never directly on the product.',
      'White labels: write in black pen only.',
      'Vintage items with original boxes: pack the box with the item. All original boxes are in BOH shelving.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'Tape colour codes',
          tableData: {
            headers: ['Colour', 'Use'],
            rows: [
              ['Yellow', 'Items requiring maintenance'],
              ['Blue', 'For sale but in warehouse (space constraints)'],
              ['Red', 'Sold/reserved items. Also for sealing envelopes and packaging.'],
              ['White', 'General non-retail use'],
            ],
          },
        },
        {
          heading: 'Round label colour codes',
          tableData: {
            headers: ['Colour', 'Meaning'],
            rows: [
              ['Purple', '10% off'],
              ['Green', '30% off'],
              ['Brown', '50% off'],
              ['Orange', '70% off'],
              ['White', 'Preorder (write "PO"), style indicator (write "A/B/C"), or display only (write "DP")'],
            ],
          },
        },
        {
          heading: 'Important rules',
          steps: [
            'Only stick tape on cling wrap or bubble wrap — never directly on a product surface.',
            'White labels: write in black pen only.',
            'Vintage goods with original boxes: always pack with the item. Boxes are stored at BOH shelving.',
          ],
        },
      ],
    },
  },
  {
    id: '28',
    number: '28',
    title: 'Warehouse',
    category: 'Logistics',
    description: 'Warehouse organisation rules for existing stock, reserved items, and MOD inventory.',
    summary: [
      'Two warehouses: Warehouse A is in-store. Warehouse B is in Omnicorp beside the store.',
      'All items must be properly bubble wrapped and cling wrapped — no holes.',
      'Label every item: Name, SKU, quantity.',
      'Oversized items (cabinets, tables): dismantle. Screws go in a labelled ziplock bag taped to the item.',
      'Reserved items: use Reserved Items Tag.',
      'MOD: label boxes with panel size and colourway. Log everything in and out on the inventory list.',
    ],
    content: {
      type: 'procedure',
      sections: [
        {
          heading: 'General rules',
          steps: [
            'Warehouse A: in-store. Warehouse B: in Omnicorp beside the store.',
            'All items must be bubble wrapped and cling wrapped with no holes (prevents moisture).',
            'Label every item with: Name, SKU, and quantity if more than 1.',
            'Oversized items (cabinets, tables): dismantle before storing.',
            'Dismantled screws: place in labelled ziplock bag and tape to the item.',
          ],
        },
        {
          heading: 'Reserved items',
          steps: [
            'Wrap properly (no holes).',
            'Attach a Reserved Items Tag.',
            'Same dismantling rules apply for oversized pieces.',
          ],
        },
        {
          heading: 'MOD System inventory',
          steps: [
            'Label all boxes with correct panel size and colourway.',
            'Every item taken out or put back must be logged on the inventory list.',
          ],
        },
      ],
    },
  },
]

export const getSopByCategory = (category) => {
  if (category === 'All') return sopTopics
  return sopTopics.filter(s => s.category === category)
}

export const getSopById = (id) => sopTopics.find(s => s.id === id)

export const searchSop = (query) => {
  if (!query.trim()) return sopTopics
  const q = query.toLowerCase()
  return sopTopics.filter(s =>
    s.title.toLowerCase().includes(q) ||
    s.description.toLowerCase().includes(q) ||
    s.category.toLowerCase().includes(q)
  )
}
