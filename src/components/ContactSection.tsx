// "use client";
// import { motion } from "framer-motion";
// import { contact } from "@/data/content";
// import AppointmentForm from "./AppointmentForm";
// import Reveal, { fadeUp, stagger } from "./Reveal";

// const ease = [0.22, 1, 0.36, 1] as const;

// export default function ContactSection() {
//   const words = contact.title.split(" ");
//   return (
//     <section className="contact">
//       <motion.span
//         className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}
//       >
//         {contact.eyebrow}
//       </motion.span>

//       <h1 className="display">
//         {words.map((w, i) => (
//           <span className="word" key={i}>
//             <motion.span
//               style={{ display: "inline-block" }}
//               initial={{ y: "115%", filter: "blur(12px)" }}
//               animate={{ y: 0, filter: "blur(0px)" }}
//               transition={{ duration: 0.9, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
//             >
//               {w}
//             </motion.span>
//           </span>
//         ))}
//       </h1>

//       <motion.p
//         className="contact-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.8, duration: 0.8, ease }}
//       >
//         {contact.text}
//       </motion.p>

//       <div className="contact-grid">
//         <motion.div
//           className="details" variants={stagger(0.12)} initial="hidden" whileInView="show"
//           viewport={{ once: true, margin: "-60px" }}
//         >
//           {contact.details.map((d) => (
//             <motion.div className="detail" key={d.label} variants={fadeUp}>
//               <small>{d.label}</small>
//               <h3>{d.href ? <a href={d.href}>{d.value}</a> : d.value}</h3>
//             </motion.div>
//           ))}
//         </motion.div>

//         <Reveal delay={0.1}>
//           <AppointmentForm />
//         </Reveal>
//       </div>
//     </section>
//   );
// }


"use client";
import { motion } from "framer-motion";
import { contact } from "@/data/content";
import AppointmentForm from "./AppointmentForm";
import Reveal, { fadeUp, stagger } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ContactSection() {
  const words = contact.title.split(" ");
  return (
    <section className="contact">
      <motion.span
        className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}
      >
        {contact.eyebrow}
      </motion.span>

      <h1 className="display">
        {words.map((w, i) => (
          <span className="word" key={i}>
            <motion.span
              style={{ display: "inline-block" }}
              initial={{ y: "115%", filter: "blur(12px)" }}
              animate={{ y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.p
        className="contact-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease }}
      >
        {contact.text}
      </motion.p>

            {/* Div 1: contact information + form */}
      <div className="contact-grid">
        <motion.div
          className="details" variants={stagger(0.12)} initial="hidden" whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {contact.details.map((d) => (
            <motion.div className="detail" key={d.label} variants={fadeUp}>
              <small>{d.label}</small>
              <h3>{d.href ? <a href={d.href}>{d.value}</a> : d.value}</h3>
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.1}>
          <AppointmentForm />
        </Reveal>
      </div>

      {/* Div 2: Google Map, in the CTA's position */}
      <Reveal>
        <div className="cta-map">
          <iframe
            src={contact.mapSrc}
            title="Riddhi Homeopathy Clinic location"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </Reveal>
    </section>
  );
};