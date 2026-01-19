"use client";

import { IoIosHeartEmpty } from "react-icons/io";
import { BsCart3 } from "react-icons/bs";
import { LuUser } from "react-icons/lu";
import scss from "./Header.module.scss";
import { IconItem } from "@/shared/icons/ui/Icons";
import { RiMenuFill } from "react-icons/ri";
import Link from "next/link";
import Select from "@/shared/select/ui/Select";
import { useMenuModel } from "@/features/menu/model/useMenuModel";
import { ModileMenu} from './../../../features/menu/ui/modileMenu';

export default function Header() {
  const {toggelMenu,isModelOpen,closeMenu} = useMenuModel()
  return (
    <header className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.right}>
            <Link href="/"><h1>QPICK</h1></Link>
            <Select />
          </div>

          <div className={scss.left}>
            <Link href="/"><IconItem icon={<LuUser />} /></Link>
           <Link href="/favorite">
            <IconItem icon={<IoIosHeartEmpty />} count={1} /></Link>
            <Link href="/basket">
              {" "}
              <IconItem icon={<BsCart3 />} count={2} />
            </Link>
          </div>
          <div className={scss.menu} onClick={toggelMenu}>
            <IconItem icon={<RiMenuFill />} />
          </div>
        </div>
         <ModileMenu isOpen={isModelOpen} onClose={closeMenu} />
      </div>
    </header>
  );
}