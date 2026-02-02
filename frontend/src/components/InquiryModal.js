import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { toast } from 'sonner';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export function InquiryModal({ open, onOpenChange, preselectedProduct = '' }) {
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: preselectedProduct,
    quantity: '',
    message: '',
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${API}/products`);
        setProducts(res.data.products);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (preselectedProduct) {
      setFormData((prev) => ({ ...prev, product: preselectedProduct }));
    }
  }, [preselectedProduct]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/inquiry`, formData);
      toast.success(t('toast.inquirySuccess'));
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        product: '',
        quantity: '',
        message: '',
      });
      onOpenChange(false);
    } catch (error) {
      toast.error(t('toast.inquiryError'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const quantityOptions = t('inquiry.quantityOptions') || [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">
            {t('inquiry.title')}
          </DialogTitle>
          <DialogDescription>{t('inquiry.subtitle')}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="inquiry-name">{t('inquiry.form.name')}</Label>
              <Input
                id="inquiry-name"
                data-testid="inquiry-name-input"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="h-12"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inquiry-company">{t('inquiry.form.company')}</Label>
              <Input
                id="inquiry-company"
                data-testid="inquiry-company-input"
                value={formData.company}
                onChange={(e) => handleChange('company', e.target.value)}
                className="h-12"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="inquiry-email">{t('inquiry.form.email')}</Label>
              <Input
                id="inquiry-email"
                type="email"
                data-testid="inquiry-email-input"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="h-12"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inquiry-phone">{t('inquiry.form.phone')}</Label>
              <Input
                id="inquiry-phone"
                data-testid="inquiry-phone-input"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="h-12"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="inquiry-product">{t('inquiry.form.product')}</Label>
            <Select
              value={formData.product}
              onValueChange={(value) => handleChange('product', value)}
            >
              <SelectTrigger data-testid="inquiry-product-select" className="h-12">
                <SelectValue placeholder={t('inquiry.form.product')} />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {language === 'id' ? product.name_id : product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="inquiry-quantity">{t('inquiry.form.quantity')}</Label>
            <Select
              value={formData.quantity}
              onValueChange={(value) => handleChange('quantity', value)}
            >
              <SelectTrigger data-testid="inquiry-quantity-select" className="h-12">
                <SelectValue placeholder={t('inquiry.form.quantity')} />
              </SelectTrigger>
              <SelectContent>
                {Array.isArray(quantityOptions) && quantityOptions.map((option, index) => (
                  <SelectItem key={index} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="inquiry-message">{t('inquiry.form.message')}</Label>
            <Textarea
              id="inquiry-message"
              data-testid="inquiry-message-input"
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              rows={4}
            />
          </div>

          <Button
            type="submit"
            data-testid="inquiry-submit-btn"
            className="w-full h-12 rounded-full text-base font-medium"
            disabled={loading}
          >
            {loading ? t('inquiry.form.sending') : t('inquiry.form.submit')}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
