"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-[#f9f3e7] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
          {/* Left Text Content */}
          <motion.div 
            className="md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">
             Placement Drive Cell
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed max-w-lg mb-8">
              The Placement Drive Cell is a dedicated unit within an educational institution responsible for facilitating career opportunities for students. It serves as a vital link between students and the corporate world, organizing campus recruitment drives, internships, training sessions, and career guidance programs.

The cell actively works to connect with reputed companies and invite them for on-campus or virtual recruitment. It also prepares students by conducting workshops on resume building, aptitude tests, soft skills, mock interviews, and group discussions, helping them become industry-ready.

The main objectives of the Placement Drive Cell are:

To provide placement opportunities to students in reputed organizations.

To enhance students’ employability skills through structured training programs.

To bridge the gap between academia and industry requirements.

To build strong relationships with corporate partners for long-term collaboration.

The cell is usually coordinated by a team of faculty members and student representatives, ensuring smooth communication and efficient execution of all placement-related activities.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-amber-600 text-white rounded-full font-medium shadow-lg hover:shadow-amber-200/50 transition-all"
              >
                Our Story
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 border-2 border-amber-600 text-amber-600 rounded-full font-medium hover:bg-amber-50 transition-all"
              >
                Meet the Team
              </motion.div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="md:w-1/2 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-square w-full max-w-lg mx-auto">
              <Image
                src="/images/meeting.png"
                alt="John and Jai, co-founders of Hydrant"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-xl shadow-2xl"
                style={{ objectPosition: 'center 20%' }}
                priority
              />
              <div className="absolute -inset-4 -z-10 bg-gradient-to-r from-amber-200 to-amber-100 rounded-xl opacity-70"></div>
            </div>
            
            <motion.div 
              className="absolute -bottom-6 -right-6 bg-white px-6 py-3 rounded-lg shadow-lg hidden md:block"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2">
               
                <div className="text-gray-600">"Your Future Starts Here – Placement Drive 2025!"</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}