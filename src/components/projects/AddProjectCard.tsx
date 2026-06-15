interface AddProjectCardProps {
  onClick: () => void;
}

export function AddProjectCard({ onClick }: AddProjectCardProps) {
  return (
    <button type="button" onClick={onClick} className="add-project-card">
      <div className="add-project-card__icon">+</div>
      <span>Add new project</span>
    </button>
  );
}
