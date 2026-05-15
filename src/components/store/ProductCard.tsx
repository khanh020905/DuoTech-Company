"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Tag, Zap } from 'lucide-react';
import Link from 'next/link';

interface ProductCardProps {
  product: any;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.thumbnailUrl}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isFeatured && (
            <span className="bg-yellow-400 text-yellow-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
              Featured
            </span>
          )}
          <span className="bg-white/90 backdrop-blur-md text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm border border-gray-100">
            {product.category}
          </span>
        </div>
        
        {/* Quick actions overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <Link 
            href={product.previewUrl || '#'} 
            target="_blank"
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 hover:bg-[#2563EB] hover:text-white transition-all shadow-lg scale-90 group-hover:scale-100 duration-300"
          >
            <Eye size={20} />
          </Link>
          <Link 
            href={`/store/${product.slug}`}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 hover:bg-[#2563EB] hover:text-white transition-all shadow-lg scale-90 group-hover:scale-100 duration-300 delay-75"
          >
            <ShoppingCart size={20} />
          </Link>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-900 text-lg group-hover:text-[#2563EB] transition-colors line-clamp-1">
            {product.title}
          </h3>
          <div className="text-right">
            <span className="text-[#2563EB] font-black text-lg">
              {product.priceType === 'on_request' ? 'Liên hệ' : 
               product.price === 0 ? 'Miễn phí' : 
               `${product.price.toLocaleString()}đ`}
            </span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1.5 mt-4">
          {product.techStack?.slice(0, 3).map((tech: string, i: number) => (
            <span key={i} className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100 uppercase tracking-tight">
              {tech}
            </span>
          ))}
        </div>

        <Link 
          href={`/store/${product.slug}`}
          className="mt-6 w-full py-3.5 bg-gray-900 text-white text-sm font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-[#2563EB] transition-all"
        >
          Chi tiết sản phẩm
        </Link>
      </div>
    </motion.div>
  );
}
