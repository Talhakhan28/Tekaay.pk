import React from "react";
import { motion as Motion } from "framer-motion";

const PageWrapper = ({ children }) => {
   return (
     <Motion.div
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1, y: 0 }}
       transition={{ duration: 0.3 }}
     >
       {children}
     </Motion.div>
   );
 };
 
 export default PageWrapper;