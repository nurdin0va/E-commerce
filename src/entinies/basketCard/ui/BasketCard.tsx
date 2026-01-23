import React from 'react';
import scss from "./BasketCard.module.scss"
import { IconItem } from '@/shared/icons/ui/Icons';
import { MdOutlineDeleteForever } from 'react-icons/md';
interface IProps {
    img:string,
    title:string,
    price:number,
    count:number,
    totalPrice:number

}
const BasketCard = ({img,title,price,count,totalPrice}:IProps) => {
    return (
        <div className={scss.baskerCard}>
            <IconItem icon={<MdOutlineDeleteForever />}/>
            <img src={img} alt="img" />
            <div className={scss.text}>
                <h3>{title}</h3>
                <p>{price}</p>
            </div>
            <div className={scss.count}>
                <div className={scss.plus}>+</div>
               <h3>{count}</h3> 
                <div className={scss.mins}>-</div>
                <p>{totalPrice}</p>
            </div>

        </div>
    );
};

export default BasketCard;