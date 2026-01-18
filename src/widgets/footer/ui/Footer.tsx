import { IconItem } from "@/shared/icons/ui/Icons";
import scss from "./Footer.module.scss";
import { AiOutlineGlobal } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa";
import { RiTelegramLine } from "react-icons/ri";
import { SiWhatsapp } from "react-icons/si";

export default function Footer() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.logo}>
            <h2>QPICK</h2>
          </div>
          <div className={scss.nav}>
            <a href="">Избранное</a>
            <a href="">Корзина</a>
            <a href="">Контакты</a>
          </div>
          <div className={scss.server}>
            <a href="">Условия сервиса</a>
            <div className={scss.block}>
              <IconItem icon={<AiOutlineGlobal />} />
              <a href="">Кыз</a>
              <a href="">Рус</a>
              <a href="">Eng</a>
            </div>
          </div>
          <div className={scss.icons}>
            <IconItem icon={<FaInstagram />} />
            <IconItem icon={<RiTelegramLine />} />
            <IconItem icon={<SiWhatsapp />} />
          </div>
        </div>
      </div>
    </div>
  );
}
