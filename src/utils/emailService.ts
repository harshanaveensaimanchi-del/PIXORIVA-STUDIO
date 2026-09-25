import emailjs from '@emailjs/browser';

const PUBLIC_KEY   = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string;
const SERVICE_ID   = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string;
const TMPL_GENERAL = import.meta.env.VITE_EMAILJS_TEMPLATE_GENERAL as string;
const TMPL_DESIGN  = import.meta.env.VITE_EMAILJS_TEMPLATE_DESIGN  as string;

/* ── Contact form (pixoriva_general template) ── */
export interface ContactEmailParams {
  from_name:    string;
  phone:        string;
  reply_to:     string;   // user's email if provided, else empty
  service_type: string;
  event_date:   string;
  message:      string;
}

export async function sendContactEmail(params: ContactEmailParams): Promise<void> {
  await emailjs.send(
    SERVICE_ID,
    TMPL_GENERAL,
    {
      form_type:    'Contact Message',
      from_name:    params.from_name,
      phone:        params.phone,
      reply_to:     params.reply_to || '—',
      service_type: params.service_type,
      location:     '—',
      event_date:   params.event_date || '—',
      message:      params.message,
    },
    PUBLIC_KEY
  );
}

/* ── Quote form (pixoriva_general template) ── */
export interface QuoteEmailParams {
  from_name:    string;
  phone:        string;
  reply_to:     string;   // user's email
  service_type: string;
  location:     string;
  event_date:   string;
  message:      string;
}

export async function sendQuoteEmail(params: QuoteEmailParams): Promise<void> {
  await emailjs.send(
    SERVICE_ID,
    TMPL_GENERAL,
    {
      form_type:    'Quote Request',
      from_name:    params.from_name,
      phone:        params.phone,
      reply_to:     params.reply_to || '—',
      service_type: params.service_type,
      location:     params.location,
      event_date:   params.event_date || '—',
      message:      params.message,
    },
    PUBLIC_KEY
  );
}

/* ── Design enquiry (pixoriva_design template) ── */
export interface DesignEmailParams {
  from_name:    string;
  phone:        string;
  reply_to:     string;   // user's email if provided
  company:      string;
  service_type: string;
  message:      string;
}

export async function sendDesignEmail(params: DesignEmailParams): Promise<void> {
  await emailjs.send(
    SERVICE_ID,
    TMPL_DESIGN,
    {
      from_name:    params.from_name,
      phone:        params.phone,
      reply_to:     params.reply_to || '—',
      company:      params.company || '—',
      service_type: params.service_type,
      message:      params.message,
    },
    PUBLIC_KEY
  );
}
