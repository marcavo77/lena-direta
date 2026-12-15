import nodemailer from "nodemailer"

const FROM_EMAIL = process.env.ZOHO_SMTP_USER || "contact@lena-directa.company"
const FROM_NAME = process.env.MAIL_FROM_NAME || "LeñaDirecta Aserradero"
const NOTIF_USER = process.env.ZOHO_NOTIF_USER || ""
const NOTIF_PASSWORD = process.env.ZOHO_NOTIF_PASSWORD || ""
const ADMIN_INBOX_EMAIL = process.env.CONTACT_RECEIVER_EMAIL || "contact@lena-directa.company"
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.lena-directa.company"

export function isSmtpConfigured(): boolean {
  return Boolean(process.env.ZOHO_SMTP_PASSWORD && (process.env.ZOHO_SMTP_USER || FROM_EMAIL))
}

export function isDedicatedNotifSenderConfigured(): boolean {
  return Boolean(NOTIF_USER && NOTIF_PASSWORD)
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

function sanitizeHeaderLabel(label: string): string {
  return label.replace(/[\r\n"<>]/g, " ").replace(/\s+/g, " ").trim()
}

function createTransporter(customUser?: string, customPass?: string) {
  const host = process.env.ZOHO_SMTP_HOST || "smtp.zoho.com"
  const port = Number(process.env.ZOHO_SMTP_PORT || "465")
  const user = customUser || process.env.ZOHO_SMTP_USER || FROM_EMAIL
  const pass = customPass || process.env.ZOHO_SMTP_PASSWORD || ""

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  })
}

function wrapEmailLayout(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#121110;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#e7e5e4;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#121110;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#1c1917;border:1px solid #292524;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #292524;background-color:#181615;">
              <span style="font-size:20px;font-weight:900;color:#f5f5f4;letter-spacing:-0.5px;">Leña<span style="color:#f59e0b;">Directa</span></span>
              <span style="display:block;font-size:11px;font-weight:700;color:#a8a29e;text-transform:uppercase;letter-spacing:1.2px;margin-top:4px;">Explotación Forestal y Aserradero</span>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 28px;border-top:1px solid #292524;background-color:#151312;font-size:11px;color:#a8a29e;line-height:1.6;">
              <strong style="color:#e7e5e4;">LeñaDirecta</strong> — Carretera de Vilanova a l'Arboç, Km. 2, 08800 Vilanova i la Geltrú, Barcelona, España<br />
              Email: <a href="mailto:contact@lena-directa.company" style="color:#f59e0b;text-decoration:none;">contact@lena-directa.company</a> • WhatsApp: +34 633 52 23 45<br />
              Web oficial: <a href="${SITE_URL}" style="color:#f59e0b;text-decoration:none;">${SITE_URL}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export async function sendMail({
  to,
  subject,
  html,
  text,
  replyTo,
  fromName,
}: {
  to: string
  subject: string
  html: string
  text: string
  replyTo?: string
  fromName?: string
}): Promise<{ sent: boolean; error?: string }> {
  if (!isSmtpConfigured()) {
    console.warn("[Mailer] ZOHO_SMTP_PASSWORD non configuré — envoi SMTP ignoré pour:", subject)
    return { sent: false, error: "SMTP Zoho non configuré" }
  }

  try {
    const transporter = createTransporter()
    const cleanName = sanitizeHeaderLabel(fromName || FROM_NAME)
    await transporter.sendMail({
      from: `"${cleanName}" <${FROM_EMAIL}>`,
      to,
      replyTo: replyTo || FROM_EMAIL,
      subject,
      text,
      html,
    })
    return { sent: true }
  } catch (err: any) {
    console.error("[Mailer] Erreur SMTP Zoho:", err?.message || err)
    return { sent: false, error: err?.message || "Erreur SMTP" }
  }
}

/**
 * Envoie une notification interne vers la boîte admin (contact@lena-directa.company)
 * avec un nom d'expéditeur dynamique (ex: nom du client pour Contact, type d'alerte pour Virement/Commande).
 * Utilise ZOHO_NOTIF_USER (ex: noreply@lena-directa.company) lorsqu'il est configuré afin
 * que Zoho Webmail affiche exactement `senderLabel` au lieu de "Me".
 */
export async function sendAdminNotificationMail({
  senderLabel,
  replyTo,
  subject,
  html,
  text,
}: {
  senderLabel: string
  replyTo?: string
  subject: string
  html: string
  text: string
}): Promise<{ sent: boolean; error?: string }> {
  if (!isSmtpConfigured() && !isDedicatedNotifSenderConfigured()) {
    return { sent: false, error: "SMTP Zoho non configuré" }
  }

  const cleanLabel = sanitizeHeaderLabel(senderLabel)

  try {
    if (isDedicatedNotifSenderConfigured()) {
      const transporter = createTransporter(NOTIF_USER, NOTIF_PASSWORD)
      await transporter.sendMail({
        from: `"${cleanLabel}" <${NOTIF_USER}>`,
        to: ADMIN_INBOX_EMAIL,
        replyTo: replyTo || ADMIN_INBOX_EMAIL,
        subject,
        text,
        html,
      })
      return { sent: true }
    }

    // Repli si le 2ème compte Zoho (noreply@) n'est pas encore renseigné : plus-addressing
    const [localPart, domainPart] = FROM_EMAIL.split("@")
    const subAddress = domainPart ? `${localPart}+notif@${domainPart}` : FROM_EMAIL
    const transporter = createTransporter()
    await transporter.sendMail({
      from: `"${cleanLabel}" <${subAddress}>`,
      to: ADMIN_INBOX_EMAIL,
      replyTo: replyTo || ADMIN_INBOX_EMAIL,
      subject,
      text,
      html,
    })
    return { sent: true }
  } catch (err: any) {
    console.error("[Mailer] Erreur notification admin:", err?.message || err)
    return { sent: false, error: err?.message || "Erreur SMTP" }
  }
}

export async function sendContactEmails(data: {
  fullName: string
  phone: string
  email: string
  subjectLabel: string
  message: string
}) {
  const safeName = escapeHtml(data.fullName)
  const safePhone = escapeHtml(data.phone)
  const safeEmail = escapeHtml(data.email)
  const safeSubject = escapeHtml(data.subjectLabel)
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />")

  // 1. Notification vers la boîte pro contact@lena-directa.company (affiche le nom du client)
  const adminHtml = wrapEmailLayout(
    `Nuevo mensaje de cliente: ${data.subjectLabel}`,
    `
      <div style="display:inline-block;background-color:#451a03;border:1px solid #d97706;color:#fbbf24;font-size:11px;font-weight:800;padding:4px 10px;border-radius:6px;text-transform:uppercase;margin-bottom:14px;">Nueva Consulta Web</div>
      <h1 style="margin:0 0 16px;font-size:20px;font-weight:800;color:#f5f5f4;">Mensaje de ${safeName}</h1>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#121110;border:1px solid #292524;border-radius:10px;padding:14px;margin-bottom:18px;font-size:13px;">
        <tr><td style="padding:4px 0;color:#a8a29e;width:120px;">Cliente:</td><td style="padding:4px 0;color:#f5f5f4;font-weight:700;">${safeName}</td></tr>
        <tr><td style="padding:4px 0;color:#a8a29e;">Email:</td><td style="padding:4px 0;color:#f59e0b;font-weight:700;">${safeEmail}</td></tr>
        <tr><td style="padding:4px 0;color:#a8a29e;">Teléfono:</td><td style="padding:4px 0;color:#f5f5f4;font-weight:700;">${safePhone}</td></tr>
        <tr><td style="padding:4px 0;color:#a8a29e;">Asunto:</td><td style="padding:4px 0;color:#f5f5f4;">${safeSubject}</td></tr>
      </table>
      <div style="background-color:#121110;border:1px solid #292524;border-radius:10px;padding:16px;font-size:13px;line-height:1.6;color:#d6d3d1;">
        ${safeMessage}
      </div>
      <p style="margin:18px 0 0;font-size:12px;color:#a8a29e;">
        Puedes responder directamente a este correo (Responder a: ${safeEmail}) o desde tu panel <a href="${SITE_URL}/admin?tab=messages" style="color:#f59e0b;">Admin Aserradero</a>.
      </p>
    `
  )

  const adminResult = await sendAdminNotificationMail({
    senderLabel: data.fullName,
    replyTo: data.email,
    subject: `[Contacto Web] ${data.subjectLabel} — ${data.fullName}`,
    text: `Nuevo mensaje de ${data.fullName} (${data.email} / ${data.phone})\nAsunto: ${data.subjectLabel}\n\n${data.message}`,
    html: adminHtml,
  })

  // 2. Accusé de réception automatique envoyé au client depuis contact@lena-directa.company
  const clientHtml = wrapEmailLayout(
    "Recibido: Tu consulta en LeñaDirecta",
    `
      <h1 style="margin:0 0 12px;font-size:20px;font-weight:800;color:#f5f5f4;">Hola ${safeName},</h1>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#d6d3d1;">
        Hemos recibido correctamente tu consulta sobre <strong style="color:#f59e0b;">${safeSubject}</strong>. Un asesor forestal de nuestro aserradero te responderá en un plazo máximo de 24 horas laborables.
      </p>
      <div style="background-color:#121110;border:1px solid #292524;border-radius:10px;padding:14px;font-size:12px;color:#a8a29e;line-height:1.6;margin-bottom:16px;">
        <strong style="color:#e7e5e4;display:block;margin-bottom:6px;">Resumen de tu mensaje:</strong>
        ${safeMessage}
      </div>
      <p style="margin:0;font-size:12px;color:#a8a29e;line-height:1.6;">
        ¿Necesitas una respuesta urgente? Escríbenos directamente por WhatsApp al <strong style="color:#34d399;">+34 633 52 23 45</strong> o responde a este correo.
      </p>
    `
  )

  await sendMail({
    to: data.email,
    subject: "Acuse de recibo — Tu mensaje a LeñaDirecta",
    text: `Hola ${data.fullName},\n\nHemos recibido tu consulta (${data.subjectLabel}). Un asesor del aserradero te responderá en un plazo de 24 horas laborables.\n\nUn saludo cordial,\nLeñaDirecta Aserradero`,
    html: clientHtml,
  })

  return adminResult
}

export async function sendAdminContactReplyEmail(data: {
  to: string
  clientName: string
  subjectLabel: string
  originalMessage: string
  replyText: string
}) {
  const safeName = escapeHtml(data.clientName)
  const safeReply = escapeHtml(data.replyText).replace(/\n/g, "<br />")
  const safeOrig = escapeHtml(data.originalMessage).replace(/\n/g, "<br />")

  const html = wrapEmailLayout(
    `Respuesta de LeñaDirecta: ${data.subjectLabel}`,
    `
      <h1 style="margin:0 0 12px;font-size:20px;font-weight:800;color:#f5f5f4;">Hola ${safeName},</h1>
      <div style="font-size:14px;line-height:1.65;color:#e7e5e4;margin-bottom:22px;">
        ${safeReply}
      </div>
      <div style="border-left:3px solid #d97706;padding-left:12px;font-size:12px;color:#a8a29e;line-height:1.5;">
        <strong style="color:#d6d3d1;display:block;margin-bottom:4px;">Tu mensaje inicial (${escapeHtml(data.subjectLabel)}):</strong>
        ${safeOrig}
      </div>
    `
  )

  return sendMail({
    to: data.to,
    subject: `Re: ${data.subjectLabel} — LeñaDirecta Aserradero`,
    text: `Hola ${data.clientName},\n\n${data.replyText}\n\n---\nTu mensaje inicial:\n${data.originalMessage}\n\nLeñaDirecta Aserradero\ncontact@lena-directa.company`,
    html,
  })
}

export async function sendOrderCreatedEmails(data: {
  orderId: string
  orderNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  totalFormatted: string
  items: Array<{ name: string; quantity: number; totalFormatted: string }>
}) {
  const safeName = escapeHtml(data.customerName)
  const itemsRows = data.items
    .map(
      (it) =>
        `<tr><td style="padding:8px 0;border-bottom:1px solid #292524;color:#e7e5e4;">${escapeHtml(it.name)} (x${it.quantity})</td><td align="right" style="padding:8px 0;border-bottom:1px solid #292524;color:#f59e0b;font-weight:700;">${escapeHtml(it.totalFormatted)}</td></tr>`
    )
    .join("")

  const confirmUrl = `${SITE_URL}/confirmation/${data.orderId}`

  const clientHtml = wrapEmailLayout(
    `Confirmación de pedido ${data.orderNumber}`,
    `
      <h1 style="margin:0 0 10px;font-size:20px;font-weight:800;color:#f5f5f4;">¡Gracias por tu pedido, ${safeName}!</h1>
      <p style="margin:0 0 18px;font-size:13px;line-height:1.6;color:#d6d3d1;">
        Tu pedido <strong style="color:#f59e0b;font-family:monospace;">${escapeHtml(data.orderNumber)}</strong> ha quedado registrado correctamente en nuestro aserradero.
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:13px;margin-bottom:18px;">
        ${itemsRows}
        <tr>
          <td style="padding:12px 0 0;font-weight:800;color:#f5f5f4;font-size:15px;">Total IVA incluido</td>
          <td align="right" style="padding:12px 0 0;font-weight:900;color:#f59e0b;font-size:16px;">${escapeHtml(data.totalFormatted)}</td>
        </tr>
      </table>
      <div style="background-color:#121110;border:1px solid #d97706;border-radius:12px;padding:16px;font-size:12px;line-height:1.6;margin-bottom:18px;">
        <strong style="color:#f59e0b;display:block;margin-bottom:6px;text-transform:uppercase;">Datos Bancarios para la transferencia:</strong>
        Titular: <strong style="color:#f5f5f4;">MARIA MADALENA ALVES VIEIRA DA COSTA</strong><br />
        Banco: Banco BBVA<br />
        IBAN: <strong style="color:#f59e0b;font-family:monospace;">ES46 0182 0303 3902 0162 9095</strong><br />
        SWIFT: <strong style="color:#f5f5f4;font-family:monospace;">BBVAESMM</strong><br />
        Concepto obligatorio: <strong style="color:#f5f5f4;font-family:monospace;">${escapeHtml(data.orderNumber)}</strong>
      </div>
      <div style="text-align:center;">
        <a href="${confirmUrl}" style="display:inline-block;background-color:#f59e0b;color:#0c0a09;font-weight:900;font-size:12px;text-decoration:none;padding:12px 22px;border-radius:10px;text-transform:uppercase;">Seguir mi pedido / Notificar transferencia</a>
      </div>
    `
  )

  await sendMail({
    to: data.customerEmail,
    subject: `Pedido ${data.orderNumber} registrado — LeñaDirecta`,
    text: `¡Gracias ${data.customerName}! Tu pedido ${data.orderNumber} (${data.totalFormatted}) ha sido registrado. Consulta el seguimiento y los datos bancarios aquí: ${confirmUrl}`,
    html: clientHtml,
  })

  // Notification interne vers contact@lena-directa.company (affiche "Nouvelle Commande • Nom Client")
  await sendAdminNotificationMail({
    senderLabel: `Nuevo Pedido • ${data.customerName}`,
    replyTo: data.customerEmail,
    subject: `[Pedido ${data.orderNumber}] ${data.totalFormatted} — ${data.customerName}`,
    text: `Nuevo pedido ${data.orderNumber} realizado por ${data.customerName} (${data.customerEmail} / ${data.customerPhone}) por un total de ${data.totalFormatted}. Consulta ${SITE_URL}/admin`,
    html: wrapEmailLayout(
      `Nuevo pedido ${data.orderNumber}`,
      `<div style="display:inline-block;background-color:#451a03;border:1px solid #d97706;color:#fbbf24;font-size:11px;font-weight:800;padding:4px 10px;border-radius:6px;text-transform:uppercase;margin-bottom:14px;">Nuevo Pedido</div>
       <h2 style="margin:0 0 12px;color:#f59e0b;">Pedido ${escapeHtml(data.orderNumber)}</h2>
       <p style="font-size:13px;color:#d6d3d1;">Cliente: <strong>${safeName}</strong> (${escapeHtml(data.customerEmail)} / ${escapeHtml(data.customerPhone)})</p>
       <p style="font-size:15px;color:#f5f5f4;">Importe total: <strong style="color:#f59e0b;">${escapeHtml(data.totalFormatted)}</strong></p>
       <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:12px;margin:14px 0;">${itemsRows}</table>
       <p style="margin-top:16px;"><a href="${SITE_URL}/admin?tab=orders" style="display:inline-block;background-color:#f59e0b;color:#0c0a09;font-weight:900;font-size:12px;text-decoration:none;padding:10px 18px;border-radius:8px;text-transform:uppercase;">Abrir Panel de Administración →</a></p>`
    ),
  })
}

export async function sendTransferNotifiedAdminEmail(data: {
  orderNumber: string
  customerName: string
  customerEmail: string
  totalFormatted: string
  reference?: string
}) {
  const safeName = escapeHtml(data.customerName)
  const safeRef = data.reference ? escapeHtml(data.reference) : null

  return sendAdminNotificationMail({
    senderLabel: `Transferencia Notificada • ${data.customerName}`,
    replyTo: data.customerEmail,
    subject: `[Transferencia Notificada] Pedido ${data.orderNumber} (${data.totalFormatted})`,
    text: `${data.customerName} (${data.customerEmail}) acaba de notificar que ha realizado la transferencia de ${data.totalFormatted} para el pedido ${data.orderNumber}.\n${data.reference ? `Referencia: ${data.reference}\n` : ""}Verifica y valida en: ${SITE_URL}/admin?tab=orders`,
    html: wrapEmailLayout(
      `Transferencia notificada — ${data.orderNumber}`,
      `
        <div style="display:inline-block;background-color:#451a03;border:1px solid #d97706;color:#fbbf24;font-size:11px;font-weight:800;padding:4px 10px;border-radius:6px;text-transform:uppercase;margin-bottom:14px;">Transferencia por Verificar</div>
        <h1 style="margin:0 0 12px;font-size:20px;font-weight:800;color:#f5f5f4;">Transferencia notificada por ${safeName}</h1>
        <p style="margin:0 0 16px;font-size:13px;line-height:1.6;color:#d6d3d1;">
          El cliente ha pulsado el botón confirmando el envío de la transferencia para el pedido <strong style="color:#f59e0b;font-family:monospace;">${escapeHtml(data.orderNumber)}</strong> por un importe de <strong style="color:#f5f5f4;">${escapeHtml(data.totalFormatted)}</strong>.
        </p>
        ${safeRef ? `<p style="margin:0 0 16px;font-size:13px;color:#e7e5e4;">Referencia indicada: <strong style="color:#f59e0b;">${safeRef}</strong></p>` : ""}
        <a href="${SITE_URL}/admin?tab=orders" style="display:inline-block;background-color:#10b981;color:#ffffff;font-weight:900;font-size:12px;text-decoration:none;padding:12px 22px;border-radius:10px;text-transform:uppercase;">Verificar y Validar la Transferencia →</a>
      `
    ),
  })
}

export async function sendOrderStatusUpdateEmail(data: {
  orderId: string
  orderNumber: string
  customerName: string
  customerEmail: string
  newStatus: string
}) {
  const statusLabels: Record<string, { title: string; msg: string }> = {
    paid: {
      title: "¡Pago validado!",
      msg: "Tu transferencia bancaria ha sido confirmada y validada por nuestro aserradero. Tus palés pasan a preparación.",
    },
    preparing: {
      title: "Pedido en preparación",
      msg: "Nuestro equipo está preparando y comprobando el nivel de humedad de tu leña bajo cubierta ventilada.",
    },
    out_for_delivery: {
      title: "Pedido en reparto",
      msg: "Tu pedido ha salido de nuestras instalaciones. Nuestro conductor se pondrá en contacto contigo antes de la entrega.",
    },
    delivered: {
      title: "Pedido entregado",
      msg: "Tu pedido ha sido entregado correctamente. ¡Gracias por confiar en LeñaDirecta!",
    },
  }

  const info = statusLabels[data.newStatus]
  if (!info) return { sent: false }

  const trackUrl = `${SITE_URL}/confirmation/${data.orderId}`
  const html = wrapEmailLayout(
    `${info.title} — ${data.orderNumber}`,
    `
      <h1 style="margin:0 0 12px;font-size:20px;font-weight:800;color:#f5f5f4;">Hola ${escapeHtml(data.customerName)},</h1>
      <p style="margin:0 0 14px;font-size:14px;color:#f59e0b;font-weight:800;">${escapeHtml(info.title)}</p>
      <p style="margin:0 0 20px;font-size:13px;line-height:1.6;color:#d6d3d1;">
        ${escapeHtml(info.msg)}
      </p>
      <a href="${trackUrl}" style="display:inline-block;background-color:#f59e0b;color:#0c0a09;font-weight:900;font-size:12px;text-decoration:none;padding:12px 22px;border-radius:10px;text-transform:uppercase;">Consultar seguimiento de mi pedido</a>
    `
  )

  return sendMail({
    to: data.customerEmail,
    subject: `[LeñaDirecta] ${info.title} — Pedido ${data.orderNumber}`,
    text: `Hola ${data.customerName},\n\n${info.title}\n${info.msg}\n\nSeguimiento: ${trackUrl}`,
    html,
  })
}

export async function sendSignupEmails(data: {
  fullName: string
  email: string
  phone?: string
}) {
  const safeName = escapeHtml(data.fullName)
  const safeEmail = escapeHtml(data.email)
  const safePhone = escapeHtml(data.phone || "No indicado")

  // 1. Email de bienvenue personnalisé au nouvel utilisateur
  const clientHtml = wrapEmailLayout(
    "¡Bienvenido/a a LeñaDirecta Aserradero!",
    `
      <div style="display:inline-block;background-color:#064e3b;border:1px solid #10b981;color:#34d399;font-size:11px;font-weight:800;padding:4px 10px;border-radius:6px;text-transform:uppercase;margin-bottom:14px;">Cuenta de Cliente Activada</div>
      <h1 style="margin:0 0 12px;font-size:20px;font-weight:800;color:#f5f5f4;">¡Bienvenido/a al aserradero, ${safeName}!</h1>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#d6d3d1;">
        Tu espacio personal en <strong style="color:#f59e0b;">LeñaDirecta</strong> ya está creado y activo. A partir de ahora puedes seguir tus pedidos en tiempo real, consultar nuestros datos bancarios oficiales y gestionar tus entregas a domicilio.
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#121110;border:1px solid #292524;border-radius:10px;padding:14px;margin-bottom:20px;font-size:13px;">
        <tr><td style="padding:4px 0;color:#a8a29e;width:130px;">Titular:</td><td style="padding:4px 0;color:#f5f5f4;font-weight:700;">${safeName}</td></tr>
        <tr><td style="padding:4px 0;color:#a8a29e;">Email de acceso:</td><td style="padding:4px 0;color:#f59e0b;font-weight:700;">${safeEmail}</td></tr>
        <tr><td style="padding:4px 0;color:#a8a29e;">Teléfono:</td><td style="padding:4px 0;color:#f5f5f4;">${safePhone}</td></tr>
      </table>
      <div style="text-align:center;">
        <a href="${SITE_URL}/mon-compte" style="display:inline-block;background-color:#f59e0b;color:#0c0a09;font-weight:900;font-size:12px;text-decoration:none;padding:12px 22px;border-radius:10px;text-transform:uppercase;margin-right:8px;">Acceder a Mi Cuenta</a>
        <a href="${SITE_URL}/catalogue" style="display:inline-block;background-color:#292524;color:#f5f5f4;font-weight:700;font-size:12px;text-decoration:none;padding:12px 18px;border-radius:10px;border:1px solid #44403c;">Ver el Catálogo</a>
      </div>
    `
  )

  await sendMail({
    to: data.email,
    subject: `¡Bienvenido/a a LeñaDirecta, ${data.fullName}!`,
    text: `Hola ${data.fullName},\n\nTu cuenta de cliente en LeñaDirecta se ha creado con éxito (${data.email}). Accede a tu espacio aquí: ${SITE_URL}/mon-compte`,
    html: clientHtml,
  })

  // 2. Notification personnalisée à l'Administrateur (affiche "Nouveau Client • Nom")
  const adminHtml = wrapEmailLayout(
    `Nuevo registro de cliente: ${data.fullName}`,
    `
      <div style="display:inline-block;background-color:#451a03;border:1px solid #d97706;color:#fbbf24;font-size:11px;font-weight:800;padding:4px 10px;border-radius:6px;text-transform:uppercase;margin-bottom:14px;">Nuevo Registro de Cliente</div>
      <h1 style="margin:0 0 14px;font-size:20px;font-weight:800;color:#f5f5f4;">${safeName} acaba de crear una cuenta</h1>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#121110;border:1px solid #292524;border-radius:10px;padding:14px;margin-bottom:20px;font-size:13px;">
        <tr><td style="padding:4px 0;color:#a8a29e;width:130px;">Nombre completo:</td><td style="padding:4px 0;color:#f5f5f4;font-weight:700;">${safeName}</td></tr>
        <tr><td style="padding:4px 0;color:#a8a29e;">Email:</td><td style="padding:4px 0;color:#f59e0b;font-weight:700;">${safeEmail}</td></tr>
        <tr><td style="padding:4px 0;color:#a8a29e;">Teléfono:</td><td style="padding:4px 0;color:#f5f5f4;font-weight:700;">${safePhone}</td></tr>
        <tr><td style="padding:4px 0;color:#a8a29e;">Fecha:</td><td style="padding:4px 0;color:#d6d3d1;">${new Date().toLocaleString("es-ES")}</td></tr>
      </table>
      <a href="${SITE_URL}/admin?tab=customers" style="display:inline-block;background-color:#f59e0b;color:#0c0a09;font-weight:900;font-size:12px;text-decoration:none;padding:12px 22px;border-radius:10px;text-transform:uppercase;">Ver ficha de cliente en el Admin →</a>
    `
  )

  await sendAdminNotificationMail({
    senderLabel: `Nuevo Cliente • ${data.fullName}`,
    replyTo: data.email,
    subject: `[Nuevo Cliente] ${data.fullName} (${data.email})`,
    text: `Un nuevo cliente se acaba de registrar:\nNombre: ${data.fullName}\nEmail: ${data.email}\nTeléfono: ${data.phone || "No indicado"}\n\nConsulta ${SITE_URL}/admin?tab=customers`,
    html: adminHtml,
  })
}
