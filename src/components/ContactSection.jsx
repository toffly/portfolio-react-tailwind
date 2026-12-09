import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { Mail, Map, Phone, Send } from "lucide-react";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const [isSubmit, setIsSubmit] = useState(false);

  const ref = useRef();

  const sendEmail = () => {
    (emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        ref.current,
        import.meta.env.VITE_PUBLIC_KEY,
      )
      .then(() => {
        alert("Message sent successfully!");
        ref.current.reset();
      }),
      (error) => {
        alert("Failed to send message, please try again.", error.text);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmit(true);

    sendEmail().then(() => {
      setIsSubmit(false);
    });
  };

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">Contact Infomation</h3>
            <div className="space-y-6 justify-center">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center min-w-40">
                  <h4 className="font-medium">Email</h4>
                  <a
                    href="mailto:toffly2@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    toffly2@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center min-w-40">
                  <h4 className="font-medium">Phone</h4>
                  <a className="text-muted-foreground hover:text-primary transition-colors cursor-event-none">
                    087-371-9388
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Map className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center min-w-40">
                  <h4 className="font-medium">Location</h4>
                  <a
                    href="mailto:toffly2@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Bangkok, Thailand
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="font-medium mb-4">Connect With Me</h4>
              <div className="flex space-x-4 justify-center">
                <a href="https://github.com/toffly" target="_blank">
                  <GitHubLogoIcon className="w-8 h-8" />
                </a>
                <a
                  href="https://www.linkedin.com/in/peerapat-mapitak-a29358320/"
                  target="_blank"
                >
                  <LinkedInLogoIcon className="w-8 h-8" />
                </a>
              </div>
            </div>
          </div>
          <div className="bg-card p-8 rounded-lg shadow-xs">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
            <form ref={ref} className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="Peerapat Mapitak..."
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="example@mail.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background outline-hidden focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmit}
                className={`cosmic-button w-full flex items-center justify-center gap-2`}
              >
                {isSubmit ? "Sending..." : "Send Message"} <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
