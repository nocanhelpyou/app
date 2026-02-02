import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Leaf, FileCheck, Handshake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { InquiryModal } from '../components/InquiryModal';

export default function Home() {
  const { t } = useLanguage();
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const valueProps = [
    {
      icon: Shield,
      title: t('home.valueProps.quality.title'),
      text: t('home.valueProps.quality.text'),
    },
    {
      icon: Leaf,
      title: t('home.valueProps.sourcing.title'),
      text: t('home.valueProps.sourcing.text'),
    },
    {
      icon: FileCheck,
      title: t('home.valueProps.compliance.title'),
      text: t('home.valueProps.compliance.text'),
    },
    {
      icon: Handshake,
      title: t('home.valueProps.partnership.title'),
      text: t('home.valueProps.partnership.text'),
    },
  ];

  return (
    <div data-testid="home-page" className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1654616743580-c0fc6dcf450a?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Indonesian Spices"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1
              data-testid="hero-title"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-serif leading-tight max-w-4xl mx-auto"
            >
              {t('home.heroTitle')}
            </h1>
            <p
              data-testid="hero-subtitle"
              className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
            >
              {t('home.heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                onClick={() => setInquiryOpen(true)}
                data-testid="hero-inquiry-btn"
                className="h-14 px-8 rounded-full text-base font-medium bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                {t('home.ctaInquiry')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                asChild
                variant="outline"
                data-testid="hero-products-btn"
                className="h-14 px-8 rounded-full text-base font-medium border-2 border-white/30 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
              >
                <Link to="/products">{t('home.ctaProducts')}</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2
                data-testid="intro-title"
                className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-foreground"
              >
                {t('home.introTitle')}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('home.introText')}
              </p>
              <Button
                asChild
                data-testid="intro-learn-more-btn"
                className="h-12 px-6 rounded-full"
              >
                <Link to="/about">
                  {t('nav.about')}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1588728886994-0cbb919358c1?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="Spice Processing"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/20 rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-24 md:py-32 bg-accent/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground">
              Why Choose Hafizrecipe
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueProps.map((prop, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                data-testid={`value-prop-${index}`}
                className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <prop.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold font-serif text-foreground mb-3">
                  {prop.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{prop.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4">
              {t('products.title')}
            </h2>
            <p className="text-lg text-muted-foreground">{t('products.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {[
              { name: 'Ginger', image: 'https://images.unsplash.com/photo-1726502191689-4bfdb907e81b?crop=entropy&cs=srgb&fm=jpg&q=85' },
              { name: 'Turmeric', image: 'https://images.unsplash.com/photo-1689163351112-588662289d85?crop=entropy&cs=srgb&fm=jpg&q=85' },
              { name: 'Galangal', image: 'https://images.unsplash.com/photo-1666370182138-1943009fae51?crop=entropy&cs=srgb&fm=jpg&q=85' },
              { name: 'Black Pepper', image: 'https://images.unsplash.com/photo-1649951806971-ad0e00408773?crop=entropy&cs=srgb&fm=jpg&q=85' },
              { name: 'Coriander', image: 'https://images.unsplash.com/photo-1646980720696-5520b992c129?crop=entropy&cs=srgb&fm=jpg&q=85' },
            ].map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link to="/products" data-testid={`featured-${product.name.toLowerCase().replace(' ', '-')}`}>
                  <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-3 text-center font-medium text-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Button
              asChild
              data-testid="view-all-products-btn"
              className="h-12 px-8 rounded-full"
            >
              <Link to="/products">
                {t('home.ctaProducts')}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-primary">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-primary-foreground">
              Ready to Partner with Us?
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Contact us today to discuss your spice requirements. We are committed to providing quality products and reliable service.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={() => setInquiryOpen(true)}
                data-testid="cta-inquiry-btn"
                className="h-14 px-8 rounded-full text-base font-medium bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                {t('home.ctaInquiry')}
              </Button>
              <Button
                asChild
                variant="outline"
                data-testid="cta-contact-btn"
                className="h-14 px-8 rounded-full text-base font-medium border-2 border-primary-foreground/30 bg-transparent hover:bg-primary-foreground/10 text-primary-foreground"
              >
                <Link to="/contact">{t('nav.contact')}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <InquiryModal open={inquiryOpen} onOpenChange={setInquiryOpen} />
    </div>
  );
}
