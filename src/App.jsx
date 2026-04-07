import { useState, useEffect } from "react";
import { Navbar, Button, Card, Accordion } from "flowbite-react";

// ── DATOS ──────────────────────────────────────────────────────
const SERVICIOS = [
  {
    num: "01",
    icon: "🇺🇸",
    titulo: "Visa de Turista Americana B1/B2",
    desc: "Preparación completa para obtener tu visa de turista americana: llenado del DS-160, simulacro de entrevista consular y estrategia personalizada para tu caso.",
    precio: "$900",
    duracion: "sesión de 60 min",
    incluye: [
      "Formulario DS-160 revisado",
      "Simulacro de entrevista consular",
      "Estrategia personalizada para tu perfil",
      "Seguimiento por WhatsApp 15 días",
    ],
  },
  {
    num: "02",
    icon: "🛂",
    titulo: "Asesoría de Pasaporte",
    desc: "Te explico qué documentos necesitas, cómo llenar la solicitud correctamente y cómo agendar tu cita en la SRE sin errores ni rechazos.",
    precio: "$500",
    duracion: "sesión de 45 min",
    incluye: [
      "Revisión de documentos en tiempo real",
      "Lista personalizada de requisitos",
      "Seguimiento por WhatsApp 7 días",
    ],
  },
  {
    num: "03",
    icon: "🔄",
    titulo: "Renovación de Documentos",
    desc: "Asesoría para renovación de pasaporte vencido, robado o extraviado. También para actualización de datos o corrección de errores.",
    precio: "$500",
    duracion: "sesión de 45 min",
    incluye: [
      "Diagnóstico de tu situación",
      "Guía paso a paso actualizada",
      "Seguimiento por WhatsApp 7 días",
    ],
  },
];

const PASOS = [
  { icon: "🗓️", titulo: "Elige tu servicio", desc: "Selecciona el tipo de asesoría y el horario que más te convenga." },
  { icon: "💳", titulo: "Realiza tu pago", desc: "Transfiere vía SPEI y envía tu comprobante. Confirmamos en 2 horas." },
  { icon: "📧", titulo: "Recibe el enlace", desc: "Te enviamos el enlace de Zoom o Google Meet con fecha y hora." },
  { icon: "🎥", titulo: "Tu videollamada", desc: "Sesión privada y personalizada. Saldrás con un plan de acción claro." },
];

const TESTIMONIOS = [
  {
    texto: "¡Toda la familia con nuestra visa de turista! La Lic. Adelina nos guió en cada paso. Sin su ayuda no lo hubiéramos logrado todos juntos.",
    nombre: "Familia · Visa Turista",
    lugar: "Ciudad Altamirano, Gro.",
    img: "/img/cliente1.jpg",
  },
  {
    texto: "Tramitamos los pasaportes de los tres en una sola asesoría. La Lic. Adelina fue muy paciente y clara con cada uno de nosotros. Muy agradecidos.",
    nombre: "Familia · Pasaporte",
    lugar: "Ciudad Altamirano, Gro.",
    img: "/img/cliente2.jpg",
  },
  {
    texto: "Vine hasta la Ciudad de México y todo salió perfecto gracias a la orientación de la Lic. Adelina. ¡Mi pasaporte en mano al primer intento!",
    nombre: "Clienta · Pasaporte",
    lugar: "Ciudad Altamirano, Gro.",
    img: "/img/cliente3.jpg",
  },
];

const FAQS = [
  { q: "¿Qué necesito para la videollamada?", a: "Solo un dispositivo con internet, acceso a Zoom o Google Meet, y tus documentos actuales a la mano para revisarlos juntos en pantalla." },
  { q: "¿Cuánto tarda en confirmarse mi cita?", a: "Una vez verificada tu transferencia, recibes la confirmación y el enlace en máximo 2 horas hábiles (lunes a viernes, 9am–6pm)." },
  { q: "¿Puedo reagendar si algo me surge?", a: "Sí, puedes reagendar con al menos 6 horas de anticipación sin costo adicional. Solo avísame por WhatsApp." },
  { q: "¿Qué pasa si me niegan la visa?", a: "Si seguiste todos mis consejos y hubo negativa, te ofrezco una sesión de análisis gratuita para replantear la estrategia." },
  { q: "¿Atienden casos urgentes?", a: "Sí. Si tu cita es en los próximos días, escríbeme directo por WhatsApp y buscamos el horario más rápido disponible." },
  { q: "¿La asesoría garantiza mi trámite?", a: "Te doy toda la orientación y estrategia necesarias. La decisión final en visas corresponde a la autoridad consular. Mi tasa de éxito es del 98%." },
];

const BENEFICIOS = [
  { icon: "🎥", titulo: "Atención 100% en línea", desc: "Zoom o Google Meet. Sin traslados ni salas de espera." },
  { icon: "🔒", titulo: "Sesión privada y confidencial", desc: "Tu información personal y migratoria está completamente protegida." },
  { icon: "📱", titulo: "Seguimiento por WhatsApp", desc: "Incluido en cada servicio sin costo adicional." },
  { icon: "⚡", titulo: "Confirmación en 2 horas", desc: "Verifico tu pago y recibes el enlace al correo." },
];

// ── COMPONENTES ────────────────────────────────────────────────

function NavbarComp({ scrolled }) {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? "bg-white/97 shadow-md border-b border-blue-100"
        : "bg-white/98 border-b border-blue-50"
    } backdrop-blur-md`}
      style={{ height: "78px" }}
    >
      <div className="max-w-7xl mx-auto px-8 h-full flex items-center justify-between">
        <a href="#inicio" className="no-underline">
          <div style={{ fontFamily: "Cinzel, serif", fontSize: "17px", fontWeight: 700, color: "#1A5A9A", letterSpacing: "1px" }}>
            Lic. Adelina Aguilar Alcántar
          </div>
          <div style={{ fontSize: "9px", letterSpacing: "3px", textTransform: "uppercase", color: "#7A9AB8" }}>
            Asesora Migratoria Certificada
          </div>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["#servicios", "#proceso", "#asesor", "#testimonios", "#faq"].map((href, i) => (
            <a key={i} href={href}
              className="text-xs font-semibold tracking-widest uppercase no-underline transition-colors duration-200"
              style={{ color: "#3A5A7A", letterSpacing: "2px" }}
              onMouseEnter={e => e.target.style.color = "#3A7FC1"}
              onMouseLeave={e => e.target.style.color = "#3A5A7A"}
            >
              {["Servicios", "Cómo funciona", "La asesora", "Testimonios", "FAQ"][i]}
            </a>
          ))}
        </div>
        <a href="#agendar"
          className="hidden md:inline-block text-white font-bold text-xs tracking-widest uppercase no-underline rounded-full px-7 py-3 transition-all duration-300"
          style={{ background: "linear-gradient(135deg, #1A5A9A, #3A7FC1 55%, #5B9FD4)", boxShadow: "0 6px 22px rgba(58,127,193,0.35)" }}
          onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 10px 30px rgba(58,127,193,0.45)"; }}
          onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = "0 6px 22px rgba(58,127,193,0.35)"; }}
        >
          Agendar cita
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="inicio" className="min-h-screen grid grid-cols-1 md:grid-cols-2 relative overflow-hidden" style={{ background: "#F7FBFF" }}>
      {/* aura */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse at 60% 40%, rgba(168,212,245,0.22) 0%, transparent 60%)"
      }} />

      {/* IZQUIERDA */}
      <div className="flex flex-col justify-center px-12 md:px-16 py-24 relative z-10">
        <div className="flex items-center gap-3 mb-6" style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#3A7FC1" }}>
          <div style={{ width: "32px", height: "1px", background: "linear-gradient(90deg, #5B9FD4, transparent)" }} />
          Visas de Turista · Pasaportes · Asesoría Profesional
          <div style={{ width: "32px", height: "1px", background: "linear-gradient(90deg, transparent, #5B9FD4)" }} />
        </div>

        <h1 style={{ fontFamily: "Cinzel, serif", fontSize: "clamp(36px, 4.5vw, 66px)", fontWeight: 900, lineHeight: 1.08, color: "#0D2540" }}>
          Tu visa y pasaporte
          <em style={{ fontStyle: "italic", color: "#3A7FC1", display: "block", fontWeight: 400 }}>en las mejores manos</em>
        </h1>

        <div className="flex items-center gap-4 my-7">
          <div style={{ width: "50px", height: "1px", background: "linear-gradient(90deg, #A8D4F5, transparent)" }} />
          <span style={{ color: "#A8D4F5", fontSize: "16px" }}>🕊️</span>
          <div style={{ width: "50px", height: "1px", background: "linear-gradient(90deg, transparent, #A8D4F5)" }} />
        </div>

        <p className="mb-11 max-w-md" style={{ fontSize: "16px", color: "#3A5A7A", lineHeight: 1.9, fontWeight: 300 }}>
          Asesoría personalizada en <strong style={{ color: "#0D2540", fontWeight: 600 }}>visa de turista americana</strong> y{" "}
          <strong style={{ color: "#0D2540", fontWeight: 600 }}>pasaportes mexicanos</strong>, incluyendo renovación de documentos. Atención por videollamada desde la comodidad de tu hogar.
        </p>

        <div className="flex gap-4 flex-wrap">
          <a href="#agendar"
            className="text-white font-bold text-xs tracking-widest uppercase no-underline rounded-full px-10 py-4 transition-all duration-300"
            style={{ background: "linear-gradient(135deg, #1A5A9A, #3A7FC1 55%, #5B9FD4)", boxShadow: "0 6px 24px rgba(58,127,193,0.35)" }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-3px)"; e.target.style.boxShadow = "0 12px 36px rgba(58,127,193,0.45)"; }}
            onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = "0 6px 24px rgba(58,127,193,0.35)"; }}
          >
            Agendar videollamada
          </a>
          <a href="#servicios"
            className="font-bold text-xs tracking-widest uppercase no-underline rounded-full px-10 py-4 transition-all duration-300 bg-white border"
            style={{ color: "#3A7FC1", borderColor: "#C8DCEE", boxShadow: "0 2px 12px rgba(90,159,212,0.1)" }}
            onMouseEnter={e => { e.target.style.borderColor = "#A8D4F5"; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.target.style.borderColor = "#C8DCEE"; e.target.style.transform = ""; }}
          >
            Ver servicios
          </a>
        </div>

        {/* stats */}
        <div className="flex gap-9 mt-12 pt-9 flex-wrap" style={{ borderTop: "1px solid #E0EEFA" }}>
          {[["8+", "Años de experiencia"], ["2,400+", "Clientes atendidos"], ["98%", "Tasa de éxito"]].map(([num, label], i) => (
            <div key={i}>
              <div style={{ fontFamily: "Cinzel, serif", fontSize: "38px", fontWeight: 700, color: "#3A7FC1", lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: "11.5px", color: "#7A9AB8", marginTop: "4px" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* DERECHA */}
      <div className="relative overflow-hidden flex items-end justify-center min-h-96"
        style={{ background: "linear-gradient(160deg, #EEF6FF 0%, #DDEEFF 50%, #C8DCF0 100%)" }}>
        {/* nubes */}
        {[
          { w: 220, h: 130, top: "8%", left: "-15%", delay: "0s" },
          { w: 160, h: 100, top: "40%", right: "-8%", delay: "2.5s" },
          { w: 190, h: 110, bottom: "15%", left: "10%", delay: "5s" },
        ].map((n, i) => (
          <div key={i} className="absolute rounded-full pointer-events-none"
            style={{
              width: n.w, height: n.h,
              top: n.top, left: n.left, right: n.right, bottom: n.bottom,
              background: "rgba(255,255,255,0.45)", filter: "blur(28px)",
              animation: `flotar 9s ease-in-out ${n.delay} infinite`
            }} />
        ))}

        {/* marco decorativo */}
        <div className="absolute pointer-events-none"
          style={{ top: "100px", right: "36px", bottom: "60px", left: "36px", border: "1px solid rgba(168,212,245,0.35)", borderRadius: "8px" }}>
          <div style={{ position: "absolute", top: -1, left: -1, width: 36, height: 36, borderTop: "2px solid #A8D4F5", borderLeft: "2px solid #A8D4F5" }} />
          <div style={{ position: "absolute", bottom: -1, right: -1, width: 36, height: 36, borderBottom: "2px solid #A8D4F5", borderRight: "2px solid #A8D4F5" }} />
        </div>

        {/* foto placeholder */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10">
          <div style={{ fontSize: "64px", opacity: 0.18 }}>👤</div>
          <div style={{ fontSize: "11px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#5B9FD4", textAlign: "center" }}>
            Foto de la asesora
          </div>
        </div>

        {/* name tag */}
        <div className="absolute z-20"
          style={{ bottom: "40px", left: "32px", background: "rgba(255,255,255,0.93)", border: "1px solid #C8DCEE", borderLeft: "3px solid #5B9FD4", borderRadius: "0 10px 10px 0", padding: "14px 22px", backdropFilter: "blur(14px)", boxShadow: "0 8px 32px rgba(90,159,212,0.15)" }}>
          <div style={{ fontFamily: "Cinzel, serif", fontSize: "17px", color: "#0D2540", fontWeight: 700, marginBottom: "3px" }}>
            Lic. Adelina Aguilar Alcántar
          </div>
          <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#3A7FC1" }}>
            Asesora Migratoria · México
          </div>
        </div>
      </div>

      <style>{`
        @keyframes flotar {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.5; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.85; }
        }
      `}</style>
    </section>
  );
}

function Franja() {
  return (
    <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, #DDEEFF 30%, #A8D4F5 50%, #DDEEFF 70%, transparent)" }} />
  );
}

function Servicios() {
  return (
    <section id="servicios" className="py-28 px-8 md:px-16 bg-white" style={{ borderTop: "1px solid #E0EEFA", borderBottom: "1px solid #E0EEFA" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-4" style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#3A7FC1" }}>
          🕊️ Servicios
        </div>
        <h2 style={{ fontFamily: "Cinzel, serif", fontSize: "clamp(28px, 3.2vw, 50px)", fontWeight: 700, color: "#0D2540", marginBottom: "16px" }}>
          ¿En qué puedo <em style={{ fontStyle: "italic", color: "#3A7FC1", fontWeight: 400 }}>ayudarte?</em>
        </h2>
        <p className="mb-16 max-w-xl" style={{ fontSize: "16px", color: "#3A5A7A", lineHeight: 1.85, fontWeight: 300 }}>
          Cada sesión es una videollamada privada donde te guío paso a paso según tu situación particular.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICIOS.map((s, i) => (
            <div key={i} className="relative overflow-hidden rounded-3xl p-11 transition-all duration-300 cursor-default group"
              style={{ background: "#EEF6FF", border: "1.5px solid #E0EEFA" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#A8D4F5"; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 16px 56px rgba(90,159,212,0.14)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#E0EEFA"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
            >
              <div style={{ fontFamily: "Cinzel, serif", fontSize: "68px", fontWeight: 900, color: "rgba(90,159,212,0.07)", position: "absolute", top: "8px", right: "18px", lineHeight: 1 }}>{s.num}</div>
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-6"
                style={{ background: "linear-gradient(135deg, #DDEEFF, #EEF6FF)", border: "1.5px solid #C8DCEE", boxShadow: "0 4px 16px rgba(90,159,212,0.15)" }}>
                {s.icon}
              </div>
              <h3 style={{ fontFamily: "Cinzel, serif", fontSize: "20px", color: "#0D2540", fontWeight: 700, marginBottom: "12px", lineHeight: 1.2 }}>{s.titulo}</h3>
              <p style={{ fontSize: "14px", color: "#3A5A7A", lineHeight: 1.8, marginBottom: "22px", fontWeight: 300 }}>{s.desc}</p>
              <div className="flex items-baseline gap-2 pt-5" style={{ borderTop: "1px solid #E0EEFA" }}>
                <span style={{ fontFamily: "Cinzel, serif", fontSize: "30px", color: "#1A5A9A", fontWeight: 700 }}>{s.precio}</span>
                <span style={{ fontSize: "12px", color: "#7A9AB8" }}>MXN · {s.duracion}</span>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {s.incluye.map((item, j) => (
                  <div key={j} className="flex items-start gap-2" style={{ fontSize: "13px", color: "#3A5A7A" }}>
                    <span style={{ color: "#5B9FD4", flexShrink: 0 }}>✦</span> {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Proceso() {
  return (
    <section id="proceso" className="py-28 px-8 md:px-16" style={{ background: "#EEF6FF", borderTop: "1px solid #E0EEFA" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-4" style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#3A7FC1" }}>
          🕊️ Cómo funciona
        </div>
        <h2 style={{ fontFamily: "Cinzel, serif", fontSize: "clamp(28px, 3.2vw, 50px)", fontWeight: 700, color: "#0D2540", marginBottom: "16px" }}>
          Cuatro pasos hacia <em style={{ fontStyle: "italic", color: "#3A7FC1", fontWeight: 400 }}>tu asesoría</em>
        </h2>
        <p className="mb-16 max-w-xl" style={{ fontSize: "16px", color: "#3A5A7A", lineHeight: 1.85, fontWeight: 300 }}>
          Sin filas, sin traslados. Todo desde tu celular o computadora en menos de 24 horas.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 relative">
          {/* línea conectora */}
          <div className="hidden md:block absolute" style={{ top: "32px", left: "calc(12.5% + 24px)", right: "calc(12.5% + 24px)", height: "1px", background: "linear-gradient(90deg, #DDEEFF, #A8D4F5, #DDEEFF)", opacity: 0.7 }} />

          {PASOS.map((p, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="relative w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-6 transition-all duration-300 cursor-default"
                style={{ background: "linear-gradient(135deg, #DDEEFF, #FFFFFF)", border: "1.5px solid #C8DCEE", boxShadow: "0 4px 20px rgba(90,159,212,0.14)" }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 30px rgba(90,159,212,0.25)"; e.currentTarget.style.transform = "scale(1.07)"; e.currentTarget.style.borderColor = "#A8D4F5"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(90,159,212,0.14)"; e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = "#C8DCEE"; }}
              >
                {p.icon}
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white"
                  style={{ background: "linear-gradient(135deg, #3A7FC1, #5B9FD4)", fontSize: "9px", fontWeight: 700, boxShadow: "0 2px 8px rgba(58,127,193,0.4)" }}>
                  {i + 1}
                </div>
              </div>
              <h3 style={{ fontFamily: "Cinzel, serif", fontSize: "16px", color: "#0D2540", fontWeight: 700, marginBottom: "10px" }}>{p.titulo}</h3>
              <p style={{ fontSize: "13.5px", color: "#3A5A7A", lineHeight: 1.7, fontWeight: 300 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SobreAsesora() {
  return (
    <div id="asesor" className="grid grid-cols-1 md:grid-cols-2" style={{ background: "#FFFFFF", borderTop: "1px solid #E0EEFA" }}>
      <div className="px-16 py-24 relative overflow-hidden" style={{ borderRight: "1px solid #E0EEFA" }}>
        <div className="absolute pointer-events-none" style={{ top: "-80px", right: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(168,212,245,0.18), transparent 70%)" }} />
        <div className="flex items-center gap-2 mb-4" style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#3A7FC1" }}>
          🕊️ La asesora
        </div>
        <h2 style={{ fontFamily: "Cinzel, serif", fontSize: "36px", color: "#0D2540", fontWeight: 700, marginBottom: "4px" }}>
          Lic. Adelina Aguilar Alcántar
        </h2>
        <p style={{ fontSize: "10.5px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#3A7FC1", marginBottom: "26px" }}>
          Asesora Migratoria Certificada · México
        </p>
        <p style={{ fontSize: "15.5px", color: "#3A5A7A", lineHeight: 1.95, fontWeight: 300, marginBottom: "36px" }}>
          Con más de 8 años acompañando a familias y profesionistas en sus trámites migratorios, he desarrollado un método claro, honesto y orientado a resultados. Cada cliente recibe atención personalizada porque cada situación es única.
          <br /><br />
          Mi misión es que salgas de cada sesión con certeza total sobre tus próximos pasos.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {[["2,400+", "Clientes atendidos exitosamente"], ["98%", "Tasa de aprobación"], ["8 años", "De experiencia migratoria"], ["32", "Estados atendidos"]].map(([num, label], i) => (
            <div key={i} className="rounded-2xl p-5 transition-all duration-300"
              style={{ background: "#EEF6FF", border: "1.5px solid #E0EEFA", boxShadow: "0 2px 12px rgba(90,159,212,0.1)" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#A8D4F5"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#E0EEFA"; e.currentTarget.style.transform = ""; }}
            >
              <div style={{ fontFamily: "Cinzel, serif", fontSize: "30px", color: "#3A7FC1", fontWeight: 700, lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: "12px", color: "#7A9AB8", marginTop: "4px", lineHeight: 1.4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-16 py-24" style={{ background: "#EEF6FF" }}>
        <div className="relative">
          <div style={{ position: "absolute", top: "-10px", left: "-10px", width: "40px", height: "40px", borderTop: "2px solid #A8D4F5", borderLeft: "2px solid #A8D4F5" }} />
          <div style={{ position: "absolute", bottom: "-10px", right: "-10px", width: "40px", height: "40px", borderBottom: "2px solid #A8D4F5", borderRight: "2px solid #A8D4F5" }} />
          <div className="w-full rounded-2xl flex flex-col items-center justify-center gap-3"
            style={{ aspectRatio: "3/4", maxHeight: "380px", background: "linear-gradient(160deg, #DDEEFF, #EEF6FF)", border: "1.5px solid #C8DCEE", boxShadow: "0 6px 28px rgba(90,159,212,0.1)" }}>
            <div style={{ fontSize: "48px", opacity: 0.15 }}>👤</div>
            <div style={{ fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#7A9AB8" }}>Foto profesional</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Testimonios() {
  return (
    <section id="testimonios" className="py-28 px-8 md:px-16" style={{ background: "#EEF6FF", borderTop: "1px solid #E0EEFA" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-4" style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#3A7FC1" }}>
          🕊️ Testimonios
        </div>
        <h2 style={{ fontFamily: "Cinzel, serif", fontSize: "clamp(28px, 3.2vw, 50px)", fontWeight: 700, color: "#0D2540", marginBottom: "16px" }}>
          Lo que dicen mis <em style={{ fontStyle: "italic", color: "#3A7FC1", fontWeight: 400 }}>clientes</em>
        </h2>
        <p className="mb-16 max-w-xl" style={{ fontSize: "16px", color: "#3A5A7A", lineHeight: 1.85, fontWeight: 300 }}>
          Personas reales con resultados reales de Ciudad Altamirano, Guerrero.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIOS.map((t, i) => (
            <div key={i} className="rounded-3xl p-9 transition-all duration-300"
              style={{ background: "#FFFFFF", border: "1.5px solid #E0EEFA", boxShadow: "0 4px 24px rgba(90,159,212,0.1)" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 14px 50px rgba(90,159,212,0.18)"; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.borderColor = "#A8D4F5"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 4px 24px rgba(90,159,212,0.1)"; e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = "#E0EEFA"; }}
            >
              <div style={{ fontFamily: "Cinzel, serif", fontSize: "68px", color: "#DDEEFF", lineHeight: 0.7, marginBottom: "14px", fontWeight: 900 }}>"</div>
              <div style={{ color: "#5B9FD4", fontSize: "14px", letterSpacing: "3px", marginBottom: "16px" }}>★★★★★</div>
              <p style={{ fontSize: "15.5px", fontStyle: "italic", color: "#0D2540", lineHeight: 1.75, marginBottom: "24px", fontWeight: 300 }}>{t.texto}</p>
              <div className="flex items-center gap-4 pt-5" style={{ borderTop: "1px solid #E0EEFA" }}>
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0"
                  style={{ border: "2px solid #C8DCEE", background: "#DDEEFF", boxShadow: "0 2px 10px rgba(90,159,212,0.1)" }}>
                  <img src={t.img} alt={t.nombre} className="w-full h-full object-cover"
                    onError={e => { e.target.style.display = "none"; e.target.parentNode.innerHTML = "<div style='width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px'>👤</div>"; }} />
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 700, color: "#0D2540" }}>{t.nombre}</div>
                  <div style={{ fontSize: "11.5px", color: "#7A9AB8" }}>{t.lugar}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Agendar() {
  const [servicio, setServicio] = useState("");
  const [precio, setPrecio] = useState("$—");
  const [concepto, setConcepto] = useState("Selecciona un servicio");
  const [archivoNombre, setArchivoNombre] = useState("Adjuntar comprobante · PDF, JPG o PNG");
  const [enviado, setEnviado] = useState(false);

  const handleServicio = (e) => {
    const val = e.target.value;
    const txt = e.target.options[e.target.selectedIndex].text;
    setServicio(val);
    setPrecio(val ? val : "$—");
    setConcepto(val ? txt.split("—")[0].trim() : "Selecciona un servicio");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setTimeout(() => setEnviado(false), 5000);
  };

  const copiarCLABE = () => {
    navigator.clipboard.writeText("014266140089870501");
    alert("¡CLABE copiada!");
  };

  return (
    <div id="agendar" className="grid grid-cols-1 md:grid-cols-2" style={{ background: "#FFFFFF", borderTop: "1px solid #E0EEFA" }}>
      {/* IZQUIERDA */}
      <div className="px-16 py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #EEF6FF 0%, #DDEEFF 55%, #C8DCF0 100%)", borderRight: "1px solid #E0EEFA" }}>
        <div className="absolute pointer-events-none" style={{ bottom: "-80px", right: "-80px", width: "350px", height: "350px", borderRadius: "50%", background: "radial-gradient(circle, rgba(168,212,245,0.3), transparent 65%)" }} />
        <div className="flex items-center gap-2 mb-4 relative" style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#3A7FC1" }}>
          🕊️ Agenda tu sesión
        </div>
        <h2 className="relative" style={{ fontFamily: "Cinzel, serif", fontSize: "clamp(26px, 3vw, 46px)", fontWeight: 700, color: "#0D2540", lineHeight: 1.1, marginBottom: "14px" }}>
          Una llamada que<br />
          <em style={{ fontStyle: "italic", color: "#3A7FC1", fontWeight: 400 }}>lo cambia todo</em>
        </h2>
        <p className="relative mb-10" style={{ fontSize: "15px", color: "#3A5A7A", lineHeight: 1.8, fontWeight: 300 }}>
          Deja de buscar información contradictoria en internet. Una sola sesión te da la certeza y el plan exacto que necesitas.
        </p>
        <div className="relative flex flex-col gap-5">
          {BENEFICIOS.map((b, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-lg"
                style={{ background: "rgba(255,255,255,0.85)", border: "1.5px solid #C8DCEE", boxShadow: "0 4px 16px rgba(90,159,212,0.15)" }}>
                {b.icon}
              </div>
              <div>
                <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#0D2540", marginBottom: "3px" }}>{b.titulo}</h4>
                <p style={{ fontSize: "13px", color: "#3A5A7A", lineHeight: 1.6, fontWeight: 300 }}>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DERECHA — formulario */}
      <div className="px-16 py-24" style={{ background: "#F7FBFF" }}>
        <h3 style={{ fontFamily: "Cinzel, serif", fontSize: "26px", color: "#0D2540", fontWeight: 700, marginBottom: "6px" }}>
          Agendar mi asesoría
        </h3>
        <p style={{ fontSize: "13px", color: "#7A9AB8", marginBottom: "28px" }}>
          Llena el formulario, realiza tu pago y confirma tu cita.
        </p>

        {enviado && (
          <div className="mb-4 p-4 rounded-xl text-sm font-semibold"
            style={{ background: "#EEF6FF", border: "1.5px solid #A8D4F5", color: "#1A5A9A" }}>
            🕊️ Solicitud enviada · Te confirmo en menos de 2 horas
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            {[["👤", "Nombre", "text", "Tu nombre"], ["👤", "Apellidos", "text", "Tus apellidos"]].map(([icon, label, type, ph], i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <label style={{ fontSize: "10px", fontWeight: 700, color: "#7A9AB8", textTransform: "uppercase", letterSpacing: "1.5px" }}>
                  {label} <span style={{ color: "#5B9FD4" }}>✦</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm opacity-30">{icon}</span>
                  <input type={type} placeholder={ph} required
                    className="w-full rounded-xl pl-10 pr-3 py-3 text-sm outline-none transition-all"
                    style={{ border: "1.5px solid #C8DCEE", background: "#FFFFFF", color: "#0D2540", boxShadow: "0 2px 8px rgba(90,159,212,0.1)" }}
                    onFocus={e => e.target.style.borderColor = "#5B9FD4"}
                    onBlur={e => e.target.style.borderColor = "#C8DCEE"}
                  />
                </div>
              </div>
            ))}
          </div>

          {[["✉", "Correo electrónico", "email", "Para enviarte el enlace"], ["📱", "WhatsApp", "tel", "10 dígitos"]].map(([icon, label, type, ph], i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <label style={{ fontSize: "10px", fontWeight: 700, color: "#7A9AB8", textTransform: "uppercase", letterSpacing: "1.5px" }}>
                {label} <span style={{ color: "#5B9FD4" }}>✦</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm opacity-30">{icon}</span>
                <input type={type} placeholder={ph} required maxLength={type === "tel" ? 10 : undefined}
                  className="w-full rounded-xl pl-10 pr-3 py-3 text-sm outline-none transition-all"
                  style={{ border: "1.5px solid #C8DCEE", background: "#FFFFFF", color: "#0D2540", boxShadow: "0 2px 8px rgba(90,159,212,0.1)" }}
                  onFocus={e => e.target.style.borderColor = "#5B9FD4"}
                  onBlur={e => e.target.style.borderColor = "#C8DCEE"}
                />
              </div>
            </div>
          ))}

          {/* select servicio */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: "10px", fontWeight: 700, color: "#7A9AB8", textTransform: "uppercase", letterSpacing: "1.5px" }}>
              Servicio <span style={{ color: "#5B9FD4" }}>✦</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm opacity-30">📋</span>
              <select required value={servicio} onChange={handleServicio}
                className="w-full rounded-xl pl-10 pr-8 py-3 text-sm outline-none transition-all appearance-none"
                style={{ border: "1.5px solid #C8DCEE", background: "#FFFFFF", color: servicio ? "#0D2540" : "#C8DCF0", boxShadow: "0 2px 8px rgba(90,159,212,0.1)" }}
                onFocus={e => e.target.style.borderColor = "#5B9FD4"}
                onBlur={e => e.target.style.borderColor = "#C8DCEE"}
              >
                <option value="">Selecciona un servicio...</option>
                <option value="$900 MXN">Visa de Turista Americana B1/B2 — $900 MXN</option>
                <option value="$500 MXN">Asesoría de pasaporte — $500 MXN</option>
                <option value="$500 MXN">Renovación de documentos — $500 MXN</option>
              </select>
            </div>
          </div>

          {/* fecha y hora */}
          <div className="grid grid-cols-2 gap-3">
            {[["📅", "Fecha preferida", "date"], ["🕐", "Hora preferida", "time"]].map(([icon, label, type], i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <label style={{ fontSize: "10px", fontWeight: 700, color: "#7A9AB8", textTransform: "uppercase", letterSpacing: "1.5px" }}>
                  {label} <span style={{ color: "#5B9FD4" }}>✦</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm opacity-30">{icon}</span>
                  <input type={type} required
                    className="w-full rounded-xl pl-10 pr-3 py-3 text-sm outline-none transition-all"
                    style={{ border: "1.5px solid #C8DCEE", background: "#FFFFFF", color: "#0D2540", boxShadow: "0 2px 8px rgba(90,159,212,0.1)" }}
                    onFocus={e => e.target.style.borderColor = "#5B9FD4"}
                    onBlur={e => e.target.style.borderColor = "#C8DCEE"}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* resumen pago */}
          <div className="rounded-2xl p-5 flex items-center justify-between"
            style={{ background: "linear-gradient(135deg, #EEF6FF, #DDEEFF)", border: "1.5px solid #C8DCEE", boxShadow: "0 2px 14px rgba(90,159,212,0.1)" }}>
            <div>
              <div style={{ fontSize: "14px", fontWeight: 700, color: "#0D2540", marginBottom: "2px" }}>{concepto}</div>
              <div style={{ fontSize: "12px", color: "#7A9AB8" }}>Videollamada privada · 45–60 min</div>
            </div>
            <div style={{ fontFamily: "Cinzel, serif", fontSize: "34px", color: "#1A5A9A", fontWeight: 700 }}>{precio}</div>
          </div>

          {/* SPEI */}
          <div className="rounded-2xl p-5" style={{ background: "#EEF6FF", border: "1.5px solid #C8DCEE" }}>
            <div className="flex items-center gap-2 mb-3" style={{ fontSize: "9.5px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#3A7FC1" }}>
              Datos para transferencia SPEI
              <div style={{ flex: 1, height: "1px", background: "#E0EEFA" }} />
            </div>
            {[["Banco", "Santander"], ["Beneficiario", "Fabián Michel Cortés Aguilar"], ["Concepto", "Asesoría + tu nombre"]].map(([k, v], i) => (
              <div key={i} className="flex justify-between items-center py-2" style={{ borderBottom: "1px solid #E0EEFA", fontSize: "13px" }}>
                <span style={{ color: "#7A9AB8" }}>{k}</span>
                <span style={{ color: "#0D2540", fontWeight: 600 }}>{v}</span>
              </div>
            ))}
            <div className="flex justify-between items-center py-2" style={{ fontSize: "13px" }}>
              <span style={{ color: "#7A9AB8" }}>CLABE</span>
              <div className="flex items-center gap-2">
                <span style={{ fontFamily: "Courier New, monospace", fontSize: "13.5px", color: "#1A5A9A", letterSpacing: "1.5px" }}>014266140089870501</span>
                <button type="button" onClick={copiarCLABE}
                  className="rounded-lg px-2 py-1 text-xs font-bold transition-all"
                  style={{ background: "#FFFFFF", border: "1px solid #C8DCEE", color: "#3A7FC1", fontSize: "9px", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Copiar
                </button>
              </div>
            </div>
          </div>

          <p style={{ fontSize: "11.5px", color: "#7A9AB8", lineHeight: 1.6 }}>
            ⚠ Realiza tu transferencia y adjunta el comprobante antes de enviar. Confirmo en máximo 2 horas hábiles.
          </p>

          {/* upload */}
          <label className="flex items-center gap-4 rounded-xl p-4 cursor-pointer transition-all"
            style={{ border: "1.5px dashed #C8DCEE", background: "#EEF6FF" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#A8D4F5"; e.currentTarget.style.background = "#DDEEFF"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#C8DCEE"; e.currentTarget.style.background = "#EEF6FF"; }}
          >
            <span style={{ fontSize: "22px", opacity: 0.45 }}>📎</span>
            <span style={{ fontSize: "13px", color: "#7A9AB8" }}>{archivoNombre}</span>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden"
              onChange={e => setArchivoNombre(e.target.files[0] ? "✓ " + e.target.files[0].name : "Adjuntar comprobante")} />
          </label>

          <button type="submit"
            className="w-full py-4 text-white font-bold text-xs tracking-widest uppercase rounded-full transition-all duration-300"
            style={{ background: "linear-gradient(135deg, #1A5A9A, #3A7FC1 55%, #5B9FD4)", boxShadow: "0 6px 24px rgba(58,127,193,0.35)" }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 10px 32px rgba(58,127,193,0.5)"; }}
            onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = "0 6px 24px rgba(58,127,193,0.35)"; }}
          >
            🕊️ Confirmar cita y enviar
          </button>
        </form>
      </div>
    </div>
  );
}

function FAQ() {
  const [abierto, setAbierto] = useState(null);
  return (
    <section id="faq" className="py-28 px-8 md:px-16" style={{ background: "#EEF6FF", borderTop: "1px solid #E0EEFA" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-4" style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#3A7FC1" }}>
          🕊️ Preguntas frecuentes
        </div>
        <h2 style={{ fontFamily: "Cinzel, serif", fontSize: "clamp(28px, 3.2vw, 50px)", fontWeight: 700, color: "#0D2540", marginBottom: "36px" }}>
          Todo lo que necesitas <em style={{ fontStyle: "italic", color: "#3A7FC1", fontWeight: 400 }}>saber</em>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((f, i) => (
            <div key={i} className="rounded-2xl p-7 cursor-pointer transition-all duration-300"
              style={{ background: abierto === i ? "#FFFFFF" : "#FFFFFF", border: `1.5px solid ${abierto === i ? "#5B9FD4" : "#E0EEFA"}`, boxShadow: abierto === i ? "0 8px 28px rgba(90,159,212,0.18)" : "0 2px 12px rgba(90,159,212,0.1)" }}
              onClick={() => setAbierto(abierto === i ? null : i)}
            >
              <div className="flex justify-between items-start gap-2" style={{ fontFamily: "Cinzel, serif", fontSize: "14.5px", color: "#0D2540", fontWeight: 700, lineHeight: 1.3 }}>
                {f.q}
                <span style={{ color: "#5B9FD4", fontSize: "20px", transition: "transform 0.3s", transform: abierto === i ? "rotate(45deg)" : "none", flexShrink: 0 }}>+</span>
              </div>
              {abierto === i && (
                <p className="mt-3" style={{ fontSize: "13.5px", color: "#3A5A7A", lineHeight: 1.75, fontWeight: 300 }}>{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#0F2E52", padding: "64px 72px 36px" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-12">
          <div>
            <div style={{ fontFamily: "Cinzel, serif", fontSize: "20px", color: "#A8D4F5", fontWeight: 700, marginBottom: "4px" }}>
              Lic. Adelina Aguilar Alcántar
            </div>
            <div style={{ fontSize: "9.5px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#5B9FD4", marginBottom: "14px" }}>
              Asesora Migratoria Certificada
            </div>
            <p style={{ fontSize: "13px", color: "rgba(168,212,245,0.35)", lineHeight: 1.8, maxWidth: "280px", marginBottom: "22px" }}>
              Asesoría profesional en visas de turista, pasaportes y renovación de documentos. Atención por videollamada en toda la república.
            </p>
            {/* ✏️ EDITA AQUÍ: tus datos de contacto */}
            {[["💬", "WhatsApp: +52 1 (XX) XXXX-XXXX", "#"], ["✉", "contacto@asesoriavega.mx", "mailto:contacto@asesoriavega.mx"], ["📍", "México · Atención nacional en línea", "#"]].map(([icon, text, href], i) => (
              <a key={i} href={href} className="flex items-center gap-2 no-underline transition-colors duration-200 mb-2.5"
                style={{ fontSize: "13px", color: "rgba(168,212,245,0.4)" }}
                onMouseEnter={e => e.currentTarget.style.color = "#A8D4F5"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(168,212,245,0.4)"}
              >
                {icon} {text}
              </a>
            ))}
          </div>
          {[
            ["Servicios", [["#servicios", "Visa de Turista B1/B2"], ["#servicios", "Asesoría de pasaporte"], ["#servicios", "Renovación de documentos"]]],
            ["Información", [["#proceso", "Cómo funciona"], ["#asesor", "Sobre la asesora"], ["#faq", "Preguntas frecuentes"], ["#testimonios", "Testimonios"], ["#agendar", "Agendar cita"]]],
          ].map(([titulo, links], i) => (
            <div key={i}>
              <h4 style={{ fontSize: "9.5px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#5B9FD4", marginBottom: "18px" }}>{titulo}</h4>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                {links.map(([href, label], j) => (
                  <li key={j}>
                    <a href={href} className="no-underline transition-colors duration-200"
                      style={{ fontSize: "13px", color: "rgba(168,212,245,0.35)" }}
                      onMouseEnter={e => e.target.style.color = "#A8D4F5"}
                      onMouseLeave={e => e.target.style.color = "rgba(168,212,245,0.35)"}
                    >{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: "1px solid rgba(168,212,245,0.08)", fontSize: "11px", color: "rgba(168,212,245,0.2)", letterSpacing: "0.5px" }}>
          <span>© 2024 Lic. Adelina Aguilar Alcántar · Asesoría Migratoria</span>
          <span style={{ color: "#5B9FD4" }}>🕊️</span>
          <span>Todos los derechos reservados</span>
        </div>
      </div>
    </footer>
  );
}

// ── APP PRINCIPAL ──────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <NavbarComp scrolled={scrolled} />
      <Hero />
      <Franja />
      <Servicios />
      <Proceso />
      <Franja />
      <SobreAsesora />
      <Franja />
      <Testimonios />
      <Agendar />
      <FAQ />
      <Footer />
    </>
  );
}
