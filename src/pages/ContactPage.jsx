import React from 'react';
import Contact from '../components/Contact';
import { portfolioData } from '../data/portfolioData';

export default function ContactPage({ onNotify }) {
  return (
    <div className="contact-page">
      <Contact contact={portfolioData.contact} onNotify={onNotify} />
    </div>
  );
}
