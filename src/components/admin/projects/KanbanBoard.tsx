"use client";

import React, { useState, useEffect } from 'react';
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ProjectCard from './ProjectCard';
import { Plus } from 'lucide-react';

const COLUMNS = [
  { id: 'proposal', title: 'Đề xuất', color: 'bg-gray-500' },
  { id: 'in_progress', title: 'Đang làm', color: 'bg-blue-500' },
  { id: 'review', title: 'Review', color: 'bg-yellow-500' },
  { id: 'delivered', title: 'Bàn giao', color: 'bg-emerald-500' },
  { id: 'on_hold', title: 'Tạm dừng', color: 'bg-red-500' },
];

function SortableItem({ id, project, onClick }: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <ProjectCard project={project} onClick={onClick} />
    </div>
  );
}

function KanbanColumn({ id, title, color, projects, onProjectClick, onAddProject }: any) {
  const { setNodeRef } = useSortable({
    id,
    data: {
      type: 'Column',
      columnId: id,
    },
  });

  return (
    <div className="flex flex-col w-72 min-w-[18rem] bg-white/[0.02] border border-white/5 rounded-3xl p-4 min-h-[500px]">
      <div className="flex items-center justify-between mb-6 px-2">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${color}`} />
          <h3 className="font-bold text-sm text-gray-300 uppercase tracking-widest">{title}</h3>
          <span className="bg-white/5 text-gray-500 text-[10px] px-2 py-0.5 rounded-full border border-white/5">
            {projects.length}
          </span>
        </div>
        <button 
          onClick={() => onAddProject(id)}
          className="p-1.5 hover:bg-white/10 rounded-lg text-gray-500 hover:text-white transition-all"
        >
          <Plus size={16} />
        </button>
      </div>

      <div ref={setNodeRef} className="flex-1 space-y-4">
        <SortableContext items={projects.map((p: any) => p._id)} strategy={verticalListSortingStrategy}>
          {projects.map((project: any) => (
            <SortableItem 
              key={project._id} 
              id={project._id} 
              project={project} 
              onClick={() => onProjectClick(project._id)} 
            />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}

export default function KanbanBoard({ initialProjects, onStatusChange, onProjectClick, onAddProject }: any) {
  const [projects, setProjects] = useState(initialProjects);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const getProjectPos = (id: string) => projects.findIndex((p: any) => p._id === id);

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event: any) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveAProject = active.data.current?.type !== 'Column';
    const isOverAProject = over.data.current?.type !== 'Column';
    const isOverAColumn = over.data.current?.type === 'Column';

    if (!isActiveAProject) return;

    // Dragging a project over another project
    if (isActiveAProject && isOverAProject) {
      setProjects((prev: any) => {
        const activeIdx = prev.findIndex((p: any) => p._id === activeId);
        const overIdx = prev.findIndex((p: any) => p._id === overId);

        if (prev[activeIdx].status !== prev[overIdx].status) {
          const newProjects = [...prev];
          newProjects[activeIdx] = { ...newProjects[activeIdx], status: prev[overIdx].status };
          return arrayMove(newProjects, activeIdx, overIdx);
        }

        return arrayMove(prev, activeIdx, overIdx);
      });
    }

    // Dragging a project over a column
    if (isActiveAProject && isOverAColumn) {
      setProjects((prev: any) => {
        const activeIdx = prev.findIndex((p: any) => p._id === activeId);
        const newProjects = [...prev];
        newProjects[activeIdx] = { ...newProjects[activeIdx], status: overId };
        return arrayMove(newProjects, activeIdx, activeIdx);
      });
    }
  };

  const handleDragEnd = (event: any) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;

    const activeProject = projects.find((p: any) => p._id === active.id);
    if (activeProject) {
      onStatusChange(active.id, activeProject.status);
    }
  };

  const activeProject = activeId ? projects.find((p: any) => p._id === activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            id={col.id}
            title={col.title}
            color={col.color}
            projects={projects.filter((p: any) => p.status === col.id)}
            onProjectClick={onProjectClick}
            onAddProject={onAddProject}
          />
        ))}
      </div>

      <DragOverlay dropAnimation={{
        sideEffects: defaultDropAnimationSideEffects({
          styles: {
            active: {
              opacity: '0.5',
            },
          },
        }),
      }}>
        {activeProject ? (
          <div className="w-72">
            <ProjectCard project={activeProject} onClick={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
