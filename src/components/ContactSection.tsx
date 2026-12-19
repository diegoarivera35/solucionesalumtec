import { type FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

interface FormState {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  solucion: string;
  mensaje: string;
}

const INITIAL_FORM: FormState = {
  nombre: '',
  empresa: '',
  email: '',
  telefono: '',
  solucion: 'Ventanas en aluminio',
  mensaje: '',
};

const SOLUTION_OPTIONS = [
  'Ventanas en aluminio',
  'Puertas y accesos comerciales',
  'Fachadas en aluminio y vidrio',
  'Barandas, hierro y acero',
  'Proyecto integral de construcción',
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${COMPANY_INFO.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `Nueva cotización web: ${form.solucion} (${form.nombre})`,
            Nombre: form.nombre,
            Empresa: form.empresa || 'No especificada',
            Email: form.email,
            Teléfono: form.telefono,
            Solución: form.solucion,
            Mensaje: form.mensaje,
          }),
        }
      );

      if (response.ok) {
        setStatus('sent');
        setForm(INITIAL_FORM);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const whatsappPrefilledUrl = `https://wa.me/573164674271?text=${encodeURIComponent(
    `Hola Soluciones Alumtec, soy ${form.nombre || 'un interesado'}${
      form.empresa ? ` de ${form.empresa}` : ''
    }. Quisiera cotizar: ${form.solucion}. ${form.mensaje}`
  )}`;

  return (
    <section id="contacto" className="relative scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C8141B] mb-2.5">
            04 · Cotización y planta
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-900">
            Cotiza tu proyecto o visita nuestra fábrica en Bogotá
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[60ch]">
            Nos gustaría escucharte y mostrarte nuestra planta de producción. Envíanos los datos de
            tu obra o comunícate directamente con nuestro equipo comercial.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Quote Request Form */}
          <div className="lg:col-span-6 rounded-xl bg-slate-50 border border-slate-200/90 p-6 sm:p-8 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
            <h3 className="font-[var(--font-display)] text-xl font-bold text-slate-900">
              Solicitud de cotización
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Respuesta directa de nuestro departamento comercial en Bogotá.
            </p>

            {status === 'sent' ? (
              <div className="mt-6 rounded-lg bg-emerald-50 border border-emerald-200 p-6 text-emerald-950">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-[var(--font-display)] text-base font-bold">
                      Solicitud enviada con éxito
                    </h4>
                    <p className="mt-1 text-sm text-emerald-900/90 leading-relaxed">
                      Gracias por escribirnos. Nuestro equipo comercial revisará tu requerimiento y
                      se pondrá en contacto contigo muy pronto.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-4 text-sm font-semibold text-[#C8141B] hover:underline cursor-pointer"
                    >
                      Enviar otra solicitud
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-nombre"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Nombre completo *
                    </label>
                    <input
                      id="contact-nombre"
                      name="nombre"
                      type="text"
                      required
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      placeholder="Ej. Carlos Mendoza"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#C8141B] focus:outline-none focus:ring-2 focus:ring-[#C8141B]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-empresa"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Constructora o empresa
                    </label>
                    <input
                      id="contact-empresa"
                      name="empresa"
                      type="text"
                      value={form.empresa}
                      onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                      placeholder="Ej. Constructora Horizonte"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#C8141B] focus:outline-none focus:ring-2 focus:ring-[#C8141B]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="nombre@empresa.com"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#C8141B] focus:outline-none focus:ring-2 focus:ring-[#C8141B]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-telefono"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Número telefónico *
                    </label>
                    <input
                      id="contact-telefono"
                      name="telefono"
                      type="tel"
                      required
                      value={form.telefono}
                      onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                      placeholder="316 000 0000"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#C8141B] focus:outline-none focus:ring-2 focus:ring-[#C8141B]/20 tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-solucion"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Tipo de solución requerida
                  </label>
                  <select
                    id="contact-solucion"
                    name="solucion"
                    value={form.solucion}
                    onChange={(e) => setForm({ ...form, solucion: e.target.value })}
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-[#C8141B] focus:outline-none focus:ring-2 focus:ring-[#C8141B]/20"
                  >
                    {SOLUTION_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-mensaje"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Detalles del proyecto *
                  </label>
                  <textarea
                    id="contact-mensaje"
                    name="mensaje"
                    rows={4}
                    required
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                    placeholder="Indícanos ubicación de la obra, medidas aproximadas o cantidades para preparar tu propuesta."
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#C8141B] focus:outline-none focus:ring-2 focus:ring-[#C8141B]/20 resize-y"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-sm text-[#C8141B] bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5">
                    No fue posible enviar el formulario en este momento. Puedes enviarnos tu
                    cotización directamente por WhatsApp o llamarnos a nuestras líneas.
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C8141B] px-6 py-3 text-base font-semibold text-white hover:bg-[#A60F15] disabled:opacity-60 transition-colors duration-150 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {status === 'submitting' ? 'Enviando...' : 'Enviar solicitud'}
                    </span>
                  </button>

                  <a
                    href={whatsappPrefilledUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors duration-150"
                  >
                    <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                    <span>Enviar por WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Direct Click-to-Call Info + Embedded Google Map */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={COMPANY_INFO.phoneLandlineHref}
                className="group flex items-start gap-3.5 rounded-xl bg-[#0B0F17] p-5 text-white hover:bg-[#141C2B] transition-colors duration-150"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#C8141B]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-sm text-slate-400">Teléfono fijo Bogotá</span>
                  <span className="mt-0.5 block font-[var(--font-display)] text-base font-bold text-white tabular-nums group-hover:text-[#F87171] transition-colors duration-150">
                    {COMPANY_INFO.phoneLandline}
                  </span>
                </div>
              </a>

              <a
                href={COMPANY_INFO.phoneMobileHref}
                className="group flex items-start gap-3.5 rounded-xl bg-[#0B0F17] p-5 text-white hover:bg-[#141C2B] transition-colors duration-150"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#C8141B]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-sm text-slate-400">Celular y WhatsApp</span>
                  <span className="mt-0.5 block font-[var(--font-display)] text-base font-bold text-white tabular-nums group-hover:text-[#F87171] transition-colors duration-150">
                    {COMPANY_INFO.phoneMobileDisplay}
                  </span>
                </div>
              </a>

              <a
                href={COMPANY_INFO.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-xl bg-slate-50 border border-slate-200 p-5 hover:border-slate-300 transition-colors duration-150"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#C8141B]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-sm text-slate-500">Oficinas y fábrica</span>
                  <span className="mt-0.5 block text-sm font-semibold text-slate-900">
                    {COMPANY_INFO.address}
                  </span>
                  <span className="block text-sm text-slate-600">{COMPANY_INFO.city}</span>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-3.5 rounded-xl bg-slate-50 border border-slate-200 p-5 hover:border-slate-300 transition-colors duration-150"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#C8141B]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-sm text-slate-500">Correo comercial</span>
                  <span className="mt-0.5 block text-sm font-semibold text-slate-900 break-all">
                    {COMPANY_INFO.email}
                  </span>
                </div>
              </a>
            </div>

            {/* Embedded Google Map for Calle 68a No 86a 40, Bogotá */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
              <iframe
                title="Ubicación de Soluciones Alumtec en Bogotá"
                src={COMPANY_INFO.mapsEmbedUrl}
                width="100%"
                height="340"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
