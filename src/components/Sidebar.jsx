import React from "react";
import { motion, AnimatePresence } from "motion/react";

function Sidebar({ selectedNode, hoveredNode, onEdit }) {
  const displayNode = selectedNode || hoveredNode;

  return (
    <motion.div
      className="bg-stone-900 text-slate-200 flex flex-col border-l border-stone-700 overflow-y-auto"
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: displayNode ? 400 : 300, opacity: 1 }}
      exit={{ width: 0, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <div className="p-5 border-b border-slate-700 relative">
        <h1 className="text-2xl font-semibold text-slate-100 mb-1">
          Architecture Documentation
        </h1>
        <p className="text-sm text-slate-400 m-0">
          Interactive component visualization
        </p>
        {displayNode && <div className="absolute top-5 right-5 text-xl"></div>}
      </div>

      <div className="p-5 flex-1">
        <AnimatePresence mode="wait">
          {!displayNode ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: 0.2 }} // delay after sidebar anim
            >
              <p className="text-slate-500 italic text-center mt-10">
                Select/ hover node to view details
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={displayNode.id} // triggers animation on node change
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }} 
            >
              <div className="text-xs text-slate-400 mb-4 uppercase tracking-wider">
                Root
              </div>

             
              <motion.h2
                key={displayNode.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: 0.2 }} 
                className="text-xl font-semibold text-slate-100 mb-5 leading-snug"
              >
                {displayNode.label}
              </motion.h2>

              <div className="mt-5">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                    SUMMARY:
                  </span>
                  <button
                    className="bg-transparent border border-amber-500 text-amber-500 px-3 py-1 rounded text-xs flex items-center gap-1 transition-all duration-200 hover:bg-amber-500 hover:text-white"
                    onClick={() => onEdit(displayNode.id)}
                  >
                    Edit
                  </button>
                </div>

               
                <motion.p
                  key={displayNode.summary}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, delay: 0.2 }} 
                  className="text-sm leading-relaxed text-slate-300 m-0"
                >
                  {displayNode.summary}
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default Sidebar;
