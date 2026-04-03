import React from "react";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ThankYouPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#030014] text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-xl"
      >
        <div className="flex justify-center mb-6">
          <CheckCircle className="w-16 h-16 text-[#6366f1]" />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
          Message Successfully Sent
        </h1>

        <p className="text-slate-400 text-lg mb-6 leading-relaxed">
          Thank you for reaching out. I truly appreciate your interest and will
          respond within 24 hours. Looking forward to connecting and discussing
          how we can build impactful solutions together.
        </p>

        <div className="flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-3 
            bg-gradient-to-r from-[#6366f1] to-[#a855f7] 
            text-white rounded-xl font-semibold 
            transition-all duration-300 
            hover:scale-[1.03] hover:shadow-lg 
            hover:shadow-[#6366f1]/30 active:scale-[0.97]"
          >
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ThankYouPage;