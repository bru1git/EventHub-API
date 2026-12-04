import nodemailer from 'nodemailer';

export async function sendTicketConfirmation({ to, name, event, quantity, reservationCode }) {
  const required = ['MAIL_HOST', 'MAIL_USER', 'MAIL_PASS', 'MAIL_FROM'];
  if (required.some(key => !process.env[key])) {
    console.warn('Email no enviado: faltan variables MAIL_* en .env');
    return;
  }
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT || 587),
    secure: Number(process.env.MAIL_PORT) === 465,
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
  });
  await transporter.sendMail({
    from: process.env.MAIL_FROM, to,
    subject: `Inscripción confirmada: ${event.title}`,
    text: `Hola ${name}, tu inscripción está confirmada. Evento: ${event.title}. Cantidad: ${quantity}. Código: ${reservationCode}.`
  });
}
