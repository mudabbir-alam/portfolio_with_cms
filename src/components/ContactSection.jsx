import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import Button from "./Button";
import { getProfile } from "../admin/services/personal-info";
import toast from "react-hot-toast";
import { requireInternet } from "../admin/services/noInternetError";

function ContactSection() {
  const [contactInfo, setContactInfo] = useState({
    email: "",
    phone: "",
    address: "",
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function sendMessage(e) {
    e.stopPropagation();
    e.preventDefault();

    const content = `
    <p>Name: ${name}</p>
    <p>Email: ${email}</p>
    <p>Message:<br/>
    ${message}</p>
    `;

    try {
      if (!name || !email || !message) {
        throw new Error("Please fill all the information correctly");
      }
      requireInternet();
      setIsSending(true);
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE,
        import.meta.env.VITE_EMAILJS_TEMPLATE,
        {
          website: "Portfolio",
          content: content,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC,
      );
      toast.success("Message Sent Successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    } finally {
      setIsSending(false);
    }
  }

  useEffect(() => {
    const loadProfile = async () => {
      const profile = await getProfile();
      setContactInfo({
        email: profile.email,
        phone: profile.phone,
        address: profile.address,
      });
    };
    loadProfile();
  }, []);

  return (
    <section id="contact" className="py-20 lg:py-24 bg-primary/5">
      <div className="w-full max-w-360 mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="heading">Get in Touch</h2>
          <p className="text-lg mt-4 text-slate-700">
            Have a project in mind or just want to chat? I'm always open to
            discussing new opportunities and creative ideas.
          </p>
          <div className="mt-8 space-y-8">
            <div className="flex gap-2 items-center">
              <span className="h-10 w-10 bg-primary/10 rounded-full bg-[url(/icons/email.svg)] bg-center bg-no-repeat bg-size-[60%]"></span>
              {contactInfo.email}
            </div>
            <div className="flex gap-2 items-center">
              <span className="h-10 w-10 bg-primary/10 rounded-full bg-[url(/icons/phone.svg)] bg-center bg-no-repeat bg-size-[60%]"></span>
              {contactInfo.phone}
            </div>
            <div className="flex gap-2 items-center">
              <span className="h-10 w-10 bg-primary/10 rounded-full bg-[url(/icons/location.svg)] bg-center bg-no-repeat bg-size-[60%]"></span>
              {contactInfo.address}
            </div>
          </div>
        </div>
        <form
          onSubmit={sendMessage}
          className="bg-white rounded-2xl p-4 md:p-12 space-y-6 shadow-2xl h-fit"
        >
          <div className="grid md:grid-cols-2 gap-x-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="ml-1 font-bold">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Doe"
                className="border-primary border rounded-lg p-3"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="ml-1 font-bold">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. someone@example.com"
                id="email"
                className="border-primary border rounded-lg p-3"
                required
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="ml-1 font-bold">
              Your Message
            </label>
            <textarea
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can I help you"
              id="message"
              rows="5"
              className="resize-none border-primary border rounded-lg p-3"
              required
            ></textarea>
          </div>
          <Button
            type="submit"
            className={`${isSending ? "bg-secondary/70" : "bg-secondary"} button-lg w-full text-white shadow-2xl shadow-olive-600`}
            label={`${isSending ? "Sending..." : "Send Message"}`}
            isDisabled={isSending}
          />
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
