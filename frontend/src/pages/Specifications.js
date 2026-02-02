import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

export default function Specifications() {
  const { t } = useLanguage();

  const specsData = [
    { key: 'origin', label: t('specs.rows.origin.label'), value: t('specs.rows.origin.value') },
    { key: 'quality', label: t('specs.rows.quality.label'), value: t('specs.rows.quality.value') },
    { key: 'moisture', label: t('specs.rows.moisture.label'), value: t('specs.rows.moisture.value') },
    { key: 'processing', label: t('specs.rows.processing.label'), value: t('specs.rows.processing.value') },
    { key: 'packaging', label: t('specs.rows.packaging.label'), value: t('specs.rows.packaging.value') },
    { key: 'documentation', label: t('specs.rows.documentation.label'), value: t('specs.rows.documentation.value') },
  ];

  const certItems = t('specs.certItems') || [];

  return (
    <div data-testid="specifications-page" className="min-h-screen pt-20">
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
              data-testid="specs-title"
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-foreground mb-6"
            >
              {t('specs.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              {t('specs.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Specifications Table */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2
              data-testid="specs-table-title"
              className="text-2xl md:text-3xl font-bold font-serif text-foreground"
            >
              {t('specs.tableTitle')}
            </h2>

            <div className="rounded-2xl border border-border/50 overflow-hidden bg-card shadow-sm">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="text-foreground font-semibold py-4 px-6 text-base">
                      {t('specs.headers.parameter')}
                    </TableHead>
                    <TableHead className="text-foreground font-semibold py-4 px-6 text-base">
                      {t('specs.headers.specification')}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {specsData.map((row, index) => (
                    <TableRow
                      key={row.key}
                      data-testid={`spec-row-${row.key}`}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      <TableCell className="py-5 px-6 font-medium text-foreground">
                        {row.label}
                      </TableCell>
                      <TableCell className="py-5 px-6 text-muted-foreground">
                        {row.value}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 md:py-32 bg-accent/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/10 rounded-full">
                <FileCheck className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">Documentation</span>
              </div>

              <h2
                data-testid="cert-title"
                className="text-3xl md:text-4xl font-bold font-serif text-foreground"
              >
                {t('specs.certTitle')}
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('specs.certText')}
              </p>

              <div className="space-y-4">
                {Array.isArray(certItems) && certItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    data-testid={`cert-item-${index}`}
                    className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border/50"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1654616743580-c0fc6dcf450a?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="Quality Spices"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/20 rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Section */}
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
              Quality Assurance
            </h2>
            <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto">
              Every shipment from Hafizrecipe undergoes rigorous quality inspection. We are committed to meeting and exceeding international standards to ensure your complete satisfaction.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {[
                { label: 'Quality Grade', value: 'Export' },
                { label: 'Moisture', value: '≤10%' },
                { label: 'Origin', value: 'Indonesia' },
                { label: 'Compliance', value: 'International' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-primary-foreground/70">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
