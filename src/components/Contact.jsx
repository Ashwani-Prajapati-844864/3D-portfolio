import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Send, Github, Linkedin, MessageCircle, Send as Telegram } from "lucide-react";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_8zkdw4k",
        "template_t5fqn74",
        {
          from_name: form.name,
          to_name: "Ashwani Prajapati",
          from_email: form.email,
          to_email: "ashwani844864@gmail.com",
          message: form.message,
        },
        {
          publicKey: "qeAkPtvdvVTT6oLez",
        }
      )
      .then(
        () => {
          setLoading(false);
          setSuccess(true);
          setForm({
            name: "",
            email: "",
            message: "",
          });

          setTimeout(() => {
            setSuccess(false);
          }, 5000);
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("Ahh, something went wrong. Please try again.");
        }
      );
  };

  return (
    <section id="contact" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <div className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden lg:items-center`}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className='flex-[0.75] bg-black-100 p-8 rounded-2xl glassmorphism border border-white/10'
        >
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-widest">Get in touch</p>
          <h3 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">Contact.</h3>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className='mt-12 flex flex-col gap-8'
          >
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-4'>Your Name</span>
              <input
                type='text'
                name='name'
                value={form.name}
                onChange={handleChange}
                placeholder="What's your good name?"
                className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
                required
              />
            </label>
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-4'>Your email</span>
              <input
                type='email'
                name='email'
                value={form.email}
                onChange={handleChange}
                placeholder="What's your web address?"
                className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
                required
              />
            </label>
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-4'>Your Message</span>
              <textarea
                rows={7}
                name='message'
                value={form.message}
                onChange={handleChange}
                placeholder='What you want to say?'
                className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
                required
              />
            </label>

            <button
              type='submit'
              className='bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary border border-white/10 hover:border-neon-blue flex items-center gap-2 group'
            >
              {loading ? "Sending..." : "Send"}
              <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>

          {success && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-neon-blue/20 border border-neon-blue rounded-lg text-neon-blue font-bold text-center"
            >
              Thank you! I will get back to you as soon as possible.
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px] flex flex-col justify-center items-center gap-10'
        >
          <div className="flex flex-col gap-6 items-center">
            <h4 className="text-white text-[24px] font-bold">Connect with me</h4>
            <div className="flex gap-6">
              <a
                href="https://t.me/Ashwani_Prajapati_844864"
                target="_blank"
                rel="noreferrer"
                className="w-16 h-16 rounded-full glassmorphism flex justify-center items-center hover:shadow-neon hover:border-neon-blue border border-white/10 transition-all duration-300"
              >
                <Telegram className="text-white w-8 h-8" />
              </a>
              <a
                href="https://wa.me/918448641840?text=Hello%20Ashwani%20I%20want%20to%20connect%20with%20you"
                target="_blank"
                rel="noreferrer"
                className="w-16 h-16 rounded-full glassmorphism flex justify-center items-center hover:shadow-neon hover:border-neon-blue border border-white/10 transition-all duration-300"
              >
                <MessageCircle className="text-white w-8 h-8" />
              </a>
              <a
                href="https://www.linkedin.com/in/ashwani-prajapati-/"
                target="_blank"
                rel="noreferrer"
                className="w-16 h-16 rounded-full glassmorphism flex justify-center items-center hover:shadow-neon hover:border-neon-blue border border-white/10 transition-all duration-300"
              >
                <Linkedin className="text-white w-8 h-8" />
              </a>
              <a
                href="https://github.com/Ashwani-Prajapati"
                target="_blank"
                rel="noreferrer"
                className="w-16 h-16 rounded-full glassmorphism flex justify-center items-center hover:shadow-neon-red hover:border-red-accent border border-white/10 transition-all duration-300"
              >
                <Github className="text-white w-8 h-8" />
              </a>
            </div>
          </div>

          <div className="w-full h-[300px] neon-border glassmorphism rounded-2xl flex items-center justify-center p-10 text-center">
            <p className="text-secondary text-[18px]">
              "The best way to predict the future is to create it." <br />
              <span className="text-neon-blue mt-4 block">- Ashwani Prajapati</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
