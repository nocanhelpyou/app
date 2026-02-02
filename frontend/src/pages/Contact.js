import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, MapPin, Send, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, formData);
      toast.success(t('toast.contactSuccess'));
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      toast.error(t('toast.contactError'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: User,
      label: t('contact.contactPerson'),
      value: 'Tengku Azhar Hafizy',
      link: null,
    },
    {
      icon: Mail,
      label: t('contact.email'),
      value: 'hafizyazhar@gmail.com',
      link: 'mailto:hafizyazhar@gmail.com',
    },
    {
      icon: MessageCircle,
      label: t('contact.whatsapp'),
      value: '+62 822 4040 0388',
      link: 'https://wa.me/6282240400388',
      isWhatsApp: true,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Indonesia',
      link: null,
    },
  ];

  return (
    <div data-testid="contact-page" className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-accent/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1
              data-testid="contact-title"
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-foreground mb-6"
            >
              {t('contact.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              {t('contact.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2
                data-testid="form-title"
                className="text-2xl md:text-3xl font-bold font-serif text-foreground"
              >
                {t('contact.formTitle')}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">{t('contact.form.name')}</Label>
                    <Input
                      id="contact-name"
                      data-testid="contact-name-input"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className="h-14"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">{t('contact.form.email')}</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      data-testid="contact-email-input"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="h-14"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-company">{t('contact.form.company')}</Label>
                  <Input
                    id="contact-company"
                    data-testid="contact-company-input"
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    className="h-14"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-subject">{t('contact.form.subject')}</Label>
                  <Input
                    id="contact-subject"
                    data-testid="contact-subject-input"
                    value={formData.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    className="h-14"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-message">{t('contact.form.message')}</Label>
                  <Textarea
                    id="contact-message"
                    data-testid="contact-message-input"
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    rows={6}
                    className="resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  data-testid="contact-submit-btn"
                  className="w-full sm:w-auto h-14 px-10 rounded-full text-base font-medium"
                  disabled={loading}
                >
                  {loading ? (
                    t('contact.form.sending')
                  ) : (
                    <>
                      {t('contact.form.submit')}
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2
                data-testid="business-title"
                className="text-2xl md:text-3xl font-bold font-serif text-foreground"
              >
                {t('contact.businessTitle')}
              </h2>

              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    data-testid={`contact-info-${index}`}
                    className={`flex items-start gap-4 p-5 rounded-xl border border-border/50 transition-all duration-300 ${
                      item.isWhatsApp
                        ? 'bg-[#25D366]/5 border-[#25D366]/20 hover:bg-[#25D366]/10'
                        : 'bg-card hover:border-primary/30 hover:shadow-sm'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        item.isWhatsApp ? 'bg-[#25D366]/20' : 'bg-primary/10'
                      }`}
                    >
                      <item.icon
                        className={`w-5 h-5 ${
                          item.isWhatsApp ? 'text-[#25D366]' : 'text-primary'
                        }`}
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      {item.link ? (
                        <a
                          href={item.link}
                          target={item.link.startsWith('http') ? '_blank' : undefined}
                          rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                          data-testid={`contact-link-${index}`}
                          className={`text-lg font-medium transition-colors ${
                            item.isWhatsApp
                              ? 'text-[#25D366] hover:text-[#128C7E]'
                              : 'text-foreground hover:text-primary'
                          }`}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-lg font-medium text-foreground">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="pt-6"
              >
                <a
                  href="https://wa.me/6282240400388"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="whatsapp-cta-btn"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full font-medium transition-all hover:scale-105 shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </motion.div>

              {/* Closing Text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="p-6 bg-accent/50 rounded-xl border border-border/50"
              >
                <p className="text-muted-foreground leading-relaxed italic">
                  "{t('contact.closingText')}"
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Decorative) */}
      <section className="py-24 md:py-32 bg-primary">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary-foreground">
              Based in Indonesia
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Strategically located in Indonesia, we have direct access to the finest spice-growing regions in Java, Sumatra, and beyond. Our location enables efficient sourcing and timely delivery to international markets.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              {['Java', 'Sumatra', 'Lampung', 'Central Java', 'East Java'].map((region, index) => (
                <span
                  key={region}
                  className="px-4 py-2 bg-primary-foreground/10 text-primary-foreground rounded-full text-sm font-medium"
                >
                  {region}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
