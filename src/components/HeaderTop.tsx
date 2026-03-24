"use client";
import React from "react";
import { Pin, Phone, Package, Search, User, ShoppingCart, Home, Headphones, CreditCard, ChevronDown } from "lucide-react";

export default function HeaderTop() {
  return (
    <div className="bg-[#f2f2f2] border-b border-[#e5e5e5] py-2 text-[12px] text-[#555]">
      <div className="max-w-[1240px] mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Pin className="w-3.5 h-3.5 text-red-600" />
            <span>Chuyên cung cấp dịch vụ IT & AI uy tín Hà Nội và toàn quốc</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <a href="/" className="hover:text-[#f5c542] flex items-center gap-1"><Home size={14}/> Trang Chủ</a>
          <a href="/dich-vu" className="hover:text-[#f5c542] flex items-center gap-1"><Package size={14}/> Dịch Vụ</a>
          <a href="/tin-tuc" className="hover:text-[#f5c542] flex items-center gap-1">Nghiên cứu AI</a>
          <a href="/tuyen-dung" className="hover:text-[#f5c542] flex items-center gap-1">Tuyển dụng</a>
        </div>
      </div>
    </div>
  );
}
