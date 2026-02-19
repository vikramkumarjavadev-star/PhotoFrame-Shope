
import React from 'react';
import { WHATSAPP_NUMBER } from '../constants';

const ContactPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl mb-4">
        Get In Touch
      </h1>
      <p className="text-lg text-secondary mb-8">
        We'd love to hear from you! Whether you have a question about our products, an order, or just want to say hello, feel free to reach out.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
        <div className="space-y-4 text-secondary">
          <div>
            <h3 className="text-lg font-semibold text-primary">Email Us</h3>
            <a href="mailto:contact@dcrsphotography.com" className="hover:text-accent">contact@dcrsphotography.com</a>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-primary">Message Us</h3>
            <a href={`https://wa.me/${7858926596}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              +{WHATSAPP_NUMBER} (WhatsApp)
            </a>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-primary">Business Hours</h3>
            <p>Monday - Friday: 9am - 5pm</p>
            <p>Saturday: 10am - 2pm</p>
            <p>Sunday: Closed</p>
          </div>
        </div>

        <div>
          <form action="#" method="POST" className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-primary">Full name</label>
              <div className="mt-1">
                <input type="text" name="name" id="name" autoComplete="name" className="py-3 px-4 block w-full shadow-sm focus:ring-accent focus:border-accent border-slate-300 rounded-md" />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-primary">Email</label>
              <div className="mt-1">
                <input id="email" name="email" type="email" autoComplete="email" className="py-3 px-4 block w-full shadow-sm focus:ring-accent focus:border-accent border-slate-300 rounded-md" />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-primary">Message</label>
              <div className="mt-1">
                <textarea id="message" name="message" rows={4} className="py-3 px-4 block w-full shadow-sm focus:ring-accent focus:border-accent border-slate-300 rounded-md"></textarea>
              </div>
            </div>
            <div>
              <button type="submit" className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
