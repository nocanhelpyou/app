import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { InquiryModal } from '../components/InquiryModal';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Products() {
  const { t, language } = useLanguage();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${API}/products`);
        setProducts(res.data.products);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleInquiry = (productId) => {
    setSelectedProduct(productId);
    setInquiryOpen(true);
  };

  return (
    <div data-testid="products-page" className="min-h-screen pt-20">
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
              data-testid="products-title"
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-foreground mb-6"
            >
              {t('products.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              {t('products.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid - Bento Style */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="aspect-[4/5] rounded-2xl bg-muted animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {products.map((product, index) => (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  data-testid={`product-card-${product.id}`}
                  className={`group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-500 ${
                    index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                >
                  {/* Product Image */}
                  <div
                    className={`relative overflow-hidden ${
                      index === 0 ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={language === 'id' ? product.name_id : product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>

                  {/* Product Info */}
                  <div className="p-6 md:p-8 space-y-4">
                    <h2
                      className={`font-bold font-serif text-foreground ${
                        index === 0 ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
                      }`}
                    >
                      {language === 'id' ? product.name_id : product.name}
                    </h2>
                    <p
                      className={`text-muted-foreground leading-relaxed ${
                        index === 0 ? 'line-clamp-4' : 'line-clamp-3'
                      }`}
                    >
                      {language === 'id' ? product.description_id : product.description}
                    </p>

                    {/* Specifications Preview */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        {product.specifications.origin}
                      </span>
                      <span className="px-3 py-1 text-xs font-medium bg-secondary/20 text-secondary-foreground rounded-full">
                        {product.specifications.moisture}
                      </span>
                    </div>

                    <Button
                      onClick={() => handleInquiry(product.id)}
                      data-testid={`inquiry-btn-${product.id}`}
                      className="w-full h-12 rounded-full mt-4"
                    >
                      {t('products.inquiryBtn')}
                    </Button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Individual Product Sections */}
      <section className="py-24 md:py-32 bg-accent/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              data-testid={`product-section-${product.id}`}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index !== products.length - 1 ? 'mb-24 md:mb-32 pb-24 md:pb-32 border-b border-border/50' : ''
              } ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={product.image}
                    alt={language === 'id' ? product.name_id : product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h3 className="text-3xl md:text-4xl font-bold font-serif text-foreground">
                  {language === 'id' ? product.name_id : product.name}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {language === 'id' ? product.description_id : product.description}
                </p>

                {/* Detailed Specifications */}
                <div className="bg-card rounded-xl p-6 border border-border/50">
                  <h4 className="font-semibold text-foreground mb-4">Specifications</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Origin:</span>
                      <p className="font-medium text-foreground">
                        {product.specifications.origin}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Moisture:</span>
                      <p className="font-medium text-foreground">
                        {product.specifications.moisture}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <span className="text-muted-foreground">Available Forms:</span>
                      <p className="font-medium text-foreground">
                        {product.specifications.form}
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => handleInquiry(product.id)}
                  data-testid={`section-inquiry-btn-${product.id}`}
                  className="h-12 px-8 rounded-full"
                >
                  {t('products.inquiryBtn')}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <InquiryModal
        open={inquiryOpen}
        onOpenChange={setInquiryOpen}
        preselectedProduct={selectedProduct}
      />
    </div>
  );
}
