import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Leaf, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Award,
      title: t('about.values.quality.title'),
      text: t('about.values.quality.text'),
    },
    {
      icon: Users,
      title: t('about.values.transparency.title'),
      text: t('about.values.transparency.text'),
    },
    {
      icon: Leaf,
      title: t('about.values.sustainability.title'),
      text: t('about.values.sustainability.text'),
    },
    {
      icon: Globe,
      title: t('about.values.partnership.title'),
      text: t('about.values.partnership.text'),
    },
  ];

  return (
    <div data-testid="about-page" className="min-h-screen pt-20">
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
              data-testid="about-title"
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-foreground mb-6"
            >
              {t('about.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              {t('about.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Profile */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1654616743580-c0fc6dcf450a?crop=entropy&cs=srgb&fm=jpg&q=85"
                    alt="Indonesian Spices Collection"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-2xl -z-10" />
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2
                data-testid="profile-title"
                className="text-3xl md:text-4xl font-bold font-serif text-foreground"
              >
                {t('about.profileTitle')}
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>{t('about.profileText1')}</p>
                <p>{t('about.profileText2')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 md:py-32 bg-primary">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2
              data-testid="mission-title"
              className="text-3xl md:text-4xl font-bold font-serif text-primary-foreground"
            >
              {t('about.missionTitle')}
            </h2>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              {t('about.missionText')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              data-testid="values-title"
              className="text-3xl md:text-4xl font-bold font-serif text-foreground"
            >
              {t('about.valuesTitle')}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                data-testid={`value-${index}`}
                className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold font-serif text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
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
              Our Spices
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { image: 'https://images.unsplash.com/photo-1726502191689-4bfdb907e81b?crop=entropy&cs=srgb&fm=jpg&q=85', name: 'Ginger' },
              { image: 'https://images.unsplash.com/photo-1689163351112-588662289d85?crop=entropy&cs=srgb&fm=jpg&q=85', name: 'Turmeric' },
              { image: 'https://images.unsplash.com/photo-1649951806971-ad0e00408773?crop=entropy&cs=srgb&fm=jpg&q=85', name: 'Black Pepper' },
              { image: 'https://images.unsplash.com/photo-1646980720696-5520b992c129?crop=entropy&cs=srgb&fm=jpg&q=85', name: 'Coriander' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative aspect-square rounded-2xl overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white font-medium">{item.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
