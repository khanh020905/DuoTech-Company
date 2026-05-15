"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Save, 
  Calendar, 
  User, 
  Globe, 
  Mail, 
  Phone, 
  Github, 
  ExternalLink,
  Plus,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';

export default function ProjectDetailPage() {
  const router = useRouter();
  const { id } = useParams();
  const [project, setProject] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isCreatingWarranty, setIsCreatingWarranty] = useState(false);
  const [warrantyResult, setWarrantyResult] = useState<{ domain: string; password: string } | null>(null);

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/admin/projects/${id}`);
      if (res.ok) {
        const data = await res.json();
        setProject(data);
      }
    } catch (err) {
      console.error('Failed to fetch project:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project),
      });
      if (res.ok) {
        // Success notification?
      }
    } catch (err) {
      console.error('Failed to save project:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateWarrantyAccount = async () => {
    if (!project.domain) {
      alert('Dự án chưa có domain. Hãy điền domain trước khi tạo tài khoản bảo hành.');
      return;
    }
    setIsCreatingWarranty(true);
    try {
      const plainPassword = project.domain.split('.')[0] + Math.floor(1000 + Math.random() * 9000);
      const res = await fetch('/api/admin/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain: project.domain,
          companyName: project.clientName,
          email: project.clientContact?.email || '',
          phone: project.clientContact?.phone || '',
          plan: 'standard',
          warrantyMonths: 12,
          projectId: id,
          plainPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setWarrantyResult({ domain: project.domain, password: plainPassword });
      setProject({ ...project, warrantyLinked: data.client._id });
    } catch (err: any) {
      alert('Lỗi: ' + err.message);
    } finally {
      setIsCreatingWarranty(false);
    }
  };

  const addMilestone = () => {
    setProject({
      ...project,
      milestones: [
        ...project.milestones,
        { title: 'New Milestone', dueDate: new Date().toISOString(), status: 'pending' }
      ]
    });
  };

  const toggleMilestone = (index: number) => {
    const newMilestones = [...project.milestones];
    newMilestones[index].status = newMilestones[index].status === 'done' ? 'pending' : 'done';
    newMilestones[index].completedAt = newMilestones[index].status === 'done' ? new Date().toISOString() : undefined;
    setProject({ ...project, milestones: newMilestones });
  };

  if (isLoading) return <div className="min-h-screen bg-[#030303] flex items-center justify-center text-white">Loading...</div>;
  if (!project) return <div className="min-h-screen bg-[#030303] flex items-center justify-center text-white">Project not found</div>;

  return (
    <div className="min-h-screen bg-[#030303] text-white">
      {/* Topbar */}
      <header className="h-20 border-b border-white/10 px-10 flex items-center justify-between sticky top-0 bg-[#030303]/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.back()}
            className="p-2 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold">{project.name}</h1>
            <p className="text-xs text-gray-500">Chi tiết dự án & Tiến độ</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20"
          >
            <Save size={16} />
            {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: General Info */}
        <div className="lg:col-span-2 space-y-10">
          <section className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-8">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <span className="w-1.5 h-6 bg-blue-600 rounded-full" />
              Thông tin dự án
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Tên dự án</label>
                <input 
                  type="text" 
                  value={project.name}
                  onChange={(e) => setProject({...project, name: e.target.value})}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Loại hình</label>
                <select 
                  value={project.type}
                  onChange={(e) => setProject({...project, type: e.target.value})}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500/50 outline-none appearance-none"
                >
                  <option value="landing_page">Landing Page</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="web_app">Web App</option>
                  <option value="custom">Custom Solution</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Domain mục tiêu</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                  <input 
                    type="text" 
                    value={project.domain}
                    onChange={(e) => setProject({...project, domain: e.target.value})}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-blue-500/50 outline-none"
                    placeholder="example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Deadline</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                  <input 
                    type="date" 
                    value={project.deadline?.split('T')[0]}
                    onChange={(e) => setProject({...project, deadline: e.target.value})}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-blue-500/50 outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Ghi chú dự án</label>
              <textarea 
                rows={5}
                value={project.notes}
                onChange={(e) => setProject({...project, notes: e.target.value})}
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3 px-4 text-sm focus:border-blue-500/50 outline-none resize-none"
                placeholder="Nhập ghi chú, yêu cầu đặc biệt..."
              />
            </div>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <span className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                Lộ trình (Milestones)
              </h3>
              <button 
                onClick={addMilestone}
                className="text-xs text-blue-400 hover:text-white flex items-center gap-1 transition-colors"
              >
                <Plus size={14} /> Thêm cột mốc
              </button>
            </div>

            <div className="space-y-3">
              {project.milestones?.map((m: any, i: number) => (
                <div 
                  key={i}
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    m.status === 'done' ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-white/[0.02] border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleMilestone(i)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        m.status === 'done' ? 'bg-emerald-500 border-emerald-500' : 'border-gray-600 hover:border-white'
                      }`}
                    >
                      {m.status === 'done' && <CheckCircle2 size={14} className="text-white" />}
                    </button>
                    <div>
                      <p className={`text-sm font-bold ${m.status === 'done' ? 'text-gray-400 line-through' : 'text-white'}`}>{m.title}</p>
                      <div className="flex items-center gap-2 text-[10px] text-gray-500">
                        <Calendar size={10} /> {new Date(m.dueDate).toLocaleDateString('vi-VN')}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setProject({ ...project, milestones: project.milestones.filter((_: any, idx: number) => idx !== i) })}
                    className="p-2 text-gray-600 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Sidebar Actions */}
        <div className="space-y-8">
          <section className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Khách hàng</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                  <User size={18} className="text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-bold">{project.clientName}</p>
                  <p className="text-xs text-gray-500">Người đại diện</p>
                </div>
              </div>
              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Mail size={14} /> {project.clientContact.email}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Phone size={14} /> {project.clientContact.phone}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Tài chính</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Giá trị HĐ:</span>
                <span className="font-bold">{project.agreedPrice.toLocaleString()}đ</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Đặt cọc:</span>
                <button 
                  onClick={() => setProject({...project, depositPaid: !project.depositPaid})}
                  className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${
                    project.depositPaid ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-white/5 border-white/10 text-gray-500'
                  }`}
                >
                  {project.depositPaid ? 'Đã thu' : 'Chưa thu'}
                </button>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Tất toán:</span>
                <button 
                  onClick={() => setProject({...project, finalPaymentPaid: !project.finalPaymentPaid})}
                  className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${
                    project.finalPaymentPaid ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 'bg-white/5 border-white/10 text-gray-500'
                  }`}
                >
                  {project.finalPaymentPaid ? 'Đã thu' : 'Chưa thu'}
                </button>
              </div>
            </div>
          </section>

          <section className="bg-blue-600/10 border border-blue-600/20 rounded-3xl p-8 space-y-4">
            <div className="flex items-center gap-3 text-blue-400">
              <ShieldCheck size={24} />
              <h4 className="font-bold">Bàn giao & Bảo hành</h4>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Sau khi dự án được bàn giao, hãy tạo tài khoản bảo hành cho khách hàng để họ có thể quản lý website và gửi yêu cầu hỗ trợ.
            </p>
            {warrantyResult && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-2 text-xs">
                <p className="font-bold text-emerald-400">Tài khoản đã tạo — lưu lại thông tin này:</p>
                <p className="text-gray-300">Domain: <span className="font-mono text-white">{warrantyResult.domain}</span></p>
                <p className="text-gray-300">Mật khẩu: <span className="font-mono text-white">{warrantyResult.password}</span></p>
              </div>
            )}
            {project.warrantyLinked ? (
              <div className="p-4 bg-white/5 rounded-2xl flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400">Đã liên kết</span>
                <button onClick={() => router.push('/admin/warranty')} className="text-[10px] text-gray-500 hover:text-white underline">Xem portal</button>
              </div>
            ) : (
              <button
                onClick={handleCreateWarrantyAccount}
                disabled={isCreatingWarranty}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold py-3 rounded-2xl transition-all text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
              >
                {isCreatingWarranty ? 'Đang tạo...' : 'Tạo tài khoản bảo hành'}
              </button>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
