import React from "react";
import scss from "./MobileMenu.module.scss";
import { IoMdClose } from "react-icons/io";
import Link from "next/link";
interface ModileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}
export const ModileMenu: React.FC<ModileMenuProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className={scss.menuOverlay}>
      <div className={scss.menuContent}>
             <nav className={scss.menuNav}>
          <Link href="/" onClick={onClose}>Башкы бет</Link>
          <Link href="/favorite" onClick={onClose}>Тандалмалар</Link>
          <Link href="/basket" onClick={onClose}>Себет</Link>
          <Link href="/profile" onClick={onClose}>Профиль</Link>
          <Link href="/products" onClick={onClose}>Продуктар</Link>
          <Link href="/categories" onClick={onClose}>Категориялар</Link>
        </nav>
           <button className={scss.closeBtn} onClick={onClose}><IoMdClose /></button>
      </div>
    </div>
  );
};
