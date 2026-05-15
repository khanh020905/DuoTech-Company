"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, DollarSign, CheckCircle2, Clock, MoreVertical } from 'lucide-react';

interface ProjectCardProps {
  project: any;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const getDeadlineStatus = (deadline: string) => {
    const now = new Date();
    const target = new Date(deadline);
    const diffDays = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { label: 'Quá hạn', color: 'text-red-400 bg-red-400/10' };
    if (diffDays <= 7) return { label: `${diffDays} ngày còn lại`, color: 'text-yellow-400 bg-yellow-400/10' };
    return { label: `${diffDays} ngày còn lại`, color: 'text-emerald-400 bg-emerald-400/10' };
  };

  const deadline = getDeadlineStatus(project.deadline);

  return (
    <motion.div
      layoutId={project._id}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="bg-white/5 border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/[0.08] transition-all group relative"
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border border-white/10 uppercase tracking-widest ${
          project.type === 'web_app' ? 'text-blue-400 bg-blue-400/10' :
          project.type === 'ecommerce' ? 'text-purple-400 bg-purple-400/10' :
          'text-gray-400 bg-white/5'
        }`}>
          {project.type.replace('_', ' ')}
        </span>
        <button className="text-gray-600 hover:text-white transition-colors">
          <MoreVertical size={16} />
        </button>
      </div>

      <h4 className="font-bold text-white mb-1 group-hover:text-blue-400 transition-colors line-clamp-1">{project.name}</h4>
      <p className="text-xs text-gray-500 mb-4 flex items-center gap-1">
        <User size={12} /> {project.clientName}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.depositPaid && (
          <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-md border border-emerald-400/20">
            <DollarSign size={10} /> Cọc
          </span>
        )}
        {project.finalPaymentPaid && (
          <span className="flex items-center gap-1 text-[10px] text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-md border border-blue-400/20">
            <CheckCircle2 size={10} /> Paid
          </span>
        )}
      </div>

      <div className="pt-4 border-t border-white/5 flex items-center justify-between">
        <div className="flex -space-x-2">
          {project.assignedTo?.map((user: any, i: number) => (
            <div 
              key={user._id || i} 
              className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 border-2 border-[#030303] flex items-center justify-center text-[10px] font-bold"
              title={user.name}
            >
              {user.name.substring(0, 1)}
            </div>
          ))}
          {(!project.assignedTo || project.assignedTo.length === 0) && (
            <div className="w-7 h-7 rounded-full bg-white/5 border-2 border-[#030303] flex items-center justify-center text-gray-600">
              <User size={12} />
            </div>
          )}
        </div>

        <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg ${deadline.color}`}>
          <Clock size={12} />
          {deadline.label}
        </div>
      </div>
    </motion.div>
  );
}
