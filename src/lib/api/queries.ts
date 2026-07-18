import { useQuery, useMutation } from '@tanstack/react-query';
import { faqs } from '@/lib/data/faq';
import { testimonials } from '@/lib/data/testimonials';
import { pricingTiers } from '@/lib/data/pricing';
import { services } from '@/lib/data/services';
import { blogPosts } from '@/lib/data/blog';
import { apiClient } from '@/lib/api/client';
import { ContactFormData } from '@/types';

export const useFAQs = (category?: string) => {
  return useQuery({
    queryKey: ['faqs', category],
    queryFn: async () => {
      if (category && category !== 'general') {
        return faqs.filter(faq => faq.category === category);
      }
      return faqs;
    },
  });
};

export const useTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: async () => testimonials,
  });
};

export const usePricingTiers = () => {
  return useQuery({
    queryKey: ['pricingTiers'],
    queryFn: async () => pricingTiers,
  });
};

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: async () => services,
  });
};

export const useBlogPosts = () => {
  return useQuery({
    queryKey: ['blogPosts'],
    queryFn: async () => blogPosts.map(({ content, ...rest }) => rest), // Omit full content for summaries
  });
};

export const useBlogPost = (slug: string) => {
  return useQuery({
    queryKey: ['blogPost', slug],
    queryFn: async () => {
      const post = blogPosts.find(p => p.slug === slug);
      if (!post) throw new Error('Post not found');
      return post;
    },
  });
};

export const useContactMutation = () => {
  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiClient.post('/contact', data);
      return response.data;
    },
  });
};
