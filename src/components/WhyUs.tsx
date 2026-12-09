// "use client";
// import { motion } from "framer-motion";
// import { why } from "@/data/content";
// import Reveal, { fadeUp, stagger } from "./Reveal";

// export default function WhyUs() {
//   return (
//     <section id="why" className="panel">
//       <div className="panel-l">
//         <Reveal><h2 className="display">{why.title}</h2></Reveal>
//         <Reveal delay={0.1}><p>{why.text}</p></Reveal>
//       </div>
//       <motion.div
//         className="items" variants={stagger(0.1)} initial="hidden" whileInView="show"
//         viewport={{ once: true, margin: "-80px" }}
//       >
//         {why.items.map((it, i) => (
//           <motion.div
//             key={it.title} className="item" variants={fadeUp}
//             whileHover={{ y: -6, backgroundColor: "#ffffff", boxShadow: "0 24px 48px -24px rgba(17,17,15,.22)" }}
//             transition={{ duration: 0.4 }}
//           >
//             <div className="row">
//               <span className="num display">{String(i + 1).padStart(2, "0")}</span><i />
//             </div>
//             <div>
//               <h3>{it.title}</h3>
//               <p>{it.text}</p>
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>
//     </section>
//   );
// }



"use client";
import { motion } from "framer-motion";
import { why } from "@/data/content";
import Reveal, { fadeUp, stagger } from "./Reveal";

export default function WhyUs() {
  return (
    <section id="why" className="panel">
      <div className="panel-l">
        <Reveal><h2 className="display">{why.title}</h2></Reveal>
        <Reveal delay={0.1}><p>{why.text}</p></Reveal>
      </div>
      <motion.div
        className="items" variants={stagger(0.1)} initial="hidden" whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        {why.items.map((it, i) => (
          <motion.div key={it.title} className="item" variants={fadeUp}>
            <div className="row">
              <span className="num ">{String(i + 1).padStart(2, "0")}</span>
              <span className="line" />
            </div>
            <div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

