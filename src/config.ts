// Business details used across the site. Fill these in before launch.
export const business = {
  name: 'Triprove',
  /** Digits only, with country code and no "+". Enquiries open in WhatsApp when set. */
  whatsapp: '8801312666071',
  /** Typed for the visitor when they tap a WhatsApp link. They can edit it before sending. */
  whatsappMessage: [
    'হ্যালো Triprove, আমি একটি ট্রিপের ব্যাপারে জানতে চাই।',
    '',
    'কোথায় যেতে চাই: ',
    'কবে: ',
    'কতজন: ',
    'যা দরকার (ভিসা / টিকিট / হোটেল / ট্যুর): ',
  ].join('\n'),
  /** Used for enquiries when no WhatsApp number is set, and shown in the footer. */
  email: '',
  /** Optional. Shown in the footer when set. */
  address: '',
};

if (!business.whatsapp && !business.email) {
  console.warn('[triprove] No WhatsApp number or email in src/config.ts: the enquiry form cannot send.');
}
