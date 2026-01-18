import { IoPhonePortraitOutline } from "react-icons/io5";
import scss from "./Select.module.scss";
import { IconItem } from "@/shared/icons/ui/Icons";

export default function Select() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.select}>
            <div className={scss.icon}>
              <IconItem icon={<IoPhonePortraitOutline />} />
            </div>
            <select name="phone_model" id="phone_model">
              <option value="" disabled selected>
                Выбрать модель телефона
              </option>
              <option value="Apple">Apple</option>
              <option value="INOI">INOI</option>
              <option value="Nokia">Nokia</option>
              <option value="Oppo">Oppo</option>
              <option value="Oppo">Xiaomi</option>
              <option value="Oppo">Realme</option>
              <option value="Oppo">Samsung</option>
              <option value="Oppo">Sony</option>
              <option value="Oppo">Vivo</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
