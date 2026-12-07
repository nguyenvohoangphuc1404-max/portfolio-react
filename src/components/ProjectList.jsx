import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import ProjectDialog from './ProjectDialog.jsx';

export default function ProjectList({ projects, onReset }) {
  const [selected, setSelected] = useState(null);

  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <p>Không có dự án phù hợp.</p>
        {onReset && (
          <button type="button" onClick={onReset}>
            Xoá lọc
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            onOpen={() => setSelected(p)}
          />
        ))}
      </div>
      <ProjectDialog
        project={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}