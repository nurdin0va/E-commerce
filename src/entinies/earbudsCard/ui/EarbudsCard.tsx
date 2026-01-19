import { IconItem } from "@/shared/icons/ui/Icons";
import scss from "./earbudseCard.module.scss";
import { IoIosHeartEmpty } from "react-icons/io";
import { BsCart3 } from "react-icons/bs";
import { MdOutlineEdit } from "react-icons/md";
interface IEarbudsCard {
  img: string;
  name: string;
  price: number;
  salePrice: number;
  rating: number;
  sale: number;
  // title:string;
}
export function EarbudsCard({
  img,
  name,
  price,
  salePrice,
  rating,
  sale,
}: IEarbudsCard) {
  return (
    <div className={scss.container}>
      <div className={scss.mainContainer}>
        <div className={scss.card}>
          <div className={scss.icons}>
            <IconItem icon={<IoIosHeartEmpty />} />
            <IconItem icon={<BsCart3 />} />
            <IconItem icon={<MdOutlineEdit />} />
          </div>
          <img src={img} alt={name} />
          <div className={scss.cardtext}>
            <div className={scss.text}>
              <h3>{name}</h3>
              <div className={scss.salePrice}>
                <h4>{price}com</h4>
                <i>{salePrice}com</i>
              </div>
              <p>-{sale}%</p>
            </div>
            <div className={scss.rating}>
              <img src="/star.png" className={scss.star} alt="img" />
              <p>{rating}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
