import scss from "./Icons.module.scss";

interface IconItemProps {
  icon: React.ReactNode;
  count?: number;
}
export function IconItem({ icon, count }: IconItemProps) {
  return (
     <div className={scss.icon}>
      {count !== undefined && (
        <div className={scss.circle}>
          <h5>{count}</h5>
        </div>
      )}
      <button>{icon}</button>
    </div>
  );
}
