"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import { createAdminClient } from "@/lib/supabase/admin"
import { sendContactEmails } from "@/lib/email/mailer"

const SUBJECT_LABELS: Record<string, string> = {
  conseil: "Asesoramiento de volumen / Elección de combustible",
  livraison: "Consulta sobre entrega y acceso de camión 19T",
  virement: "Información sobre el pago por Transferencia Bancaria",
  devis: "Solicitud de presupuesto gran volumen (comunidad, profesional)",
  autre: "Otra consulta",
}

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Por favor, indica tu nombre completo (mínimo 2 caracteres)."),
  phone: z.string().trim().min(8, "Por favor, indica un número de teléfono válido."),
  email: z.string().trim().email("Por favor, indica una dirección de correo electrónico válida."),
  subject: z.string().trim().min(2, "Por favor, selecciona el motivo de tu consulta."),
  message: z.string().trim().min(10, "Tu mensaje debe contener al menos 10 caracteres."),
})

export async function submitContactMessageAction(formData: {
  fullName: string
  phone: string
  email: string
  subject: string
  message: string
}) {
  try {
    const parsed = contactSchema.safeParse(formData)
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Formulario no válido.",
      }
    }

    const { fullName, phone, email, subject, message } = parsed.data
    const subjectLabel = SUBJECT_LABELS[subject] || subject

    const adminSupabase = createAdminClient()

    const { data: inserted, error: insertErr } = await adminSupabase
      .from("contact_messages")
      .insert({
        full_name: fullName,
        phone,
        email,
        subject: subjectLabel,
        message,
        status: "new",
        email_dispatched: false,
      })
      .select("id")
      .single()

    if (insertErr || !inserted) {
      console.error("Erreur insertion message contact:", insertErr)
      return {
        success: false,
        error: "No es posible registrar tu mensaje en este momento. Inténtalo de nuevo o contáctanos por WhatsApp.",
      }
    }

    // Tentative d'envoi via Zoho Mail SMTP (contact@lena-directa.company)
    const mailResult = await sendContactEmails({
      fullName,
      phone,
      email,
      subjectLabel,
      message,
    })

    if (mailResult.sent) {
      await adminSupabase
        .from("contact_messages")
        .update({ email_dispatched: true })
        .eq("id", inserted.id)
    }

    revalidatePath("/admin")

    return {
      success: true,
      emailSent: mailResult.sent,
    }
  } catch (err) {
    console.error("submitContactMessageAction error:", err)
    return {
      success: false,
      error: "Se ha producido un error inesperado durante el envío.",
    }
  }
}
