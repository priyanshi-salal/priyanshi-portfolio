import React, { useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_p5wtftp",
        "template_7vx68su",
        form.current,
        "0cmU8PdXyaq7C8oZJ"
      )
      .then(
        () => {
          alert("Message sent successfully ");
          form.current.reset();
        },
        (error) => {
          console.log(error);
          alert("Failed to send ");
        }
      );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="contact"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          Get In <span className="text-purple">Touch</span>
        </h2>
        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-16">
          Have a question or want to work together? Feel free to reach out!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* Contact form */}
          <div>
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              
              <div>
                <label className="block text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  className="w-full px-4 py-3 bg-dark border border-dark-400 rounded-lg outline-none"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="user_email"
                  className="w-full px-4 py-3 bg-dark border border-dark-400 rounded-lg outline-none"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  className="w-full px-4 py-3 bg-dark border border-dark-400 rounded-lg outline-none"
                  placeholder="Enter your message"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple hover:bg-purple-700 text-white 
                         font-medium py-3 px-6 rounded-lg
                          transition duration-300 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info (UNCHANGED ✅) */}
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Location</h3>
                <p className="text-gray-400">Mohali, Chandigarh</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-gray-400">priyanshisalal@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4">
                <FaPhone />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Phone</h3>
                <p className="text-gray-400">+91 9045911858</p>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
              <div className="flex space-x-4 mt-2">
                <a
                  href="https://github.com/priyanshi-salal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-dark-300
                            flex items-center justify-center text-purple hover:text-white 
                            hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50 transition duration-300"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/priyanshi-salal-2a4875384"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-dark-300
                            flex items-center justify-center text-blue-400 hover:text-white 
                            hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50 transition duration-300"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

export default Contact;