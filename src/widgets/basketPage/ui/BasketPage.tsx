"use client"
import EmtyBasket from "@/entinies/emtyCard/ui/EmtyCard";
import scss from "./BasketPage.module.scss";
import { useState } from "react";

export default function BasketPage() {
  const [emty, setEmty] = useState(true);
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          {emty ? (
            <div className={scss.basket}>
              <h2>Корзина</h2>
              <div className={scss.basketBlock}>
                <div className={scss.productCard}></div>
                <div className={scss.totalPrice}></div>
              </div>              
              <div className={scss.deliverySection}>
                <h2 className={scss.sectionTitle}>Доставка</h2>
                
                <div className={scss.addressSection}>
                  <p className={scss.addressLine}>улица Дуйсенова</p>
                  <p className={scss.addressLine}>ЖК</p>
                </div>
                
                <div className={scss.deliveryMethodSection}>
                  <span className={scss.deliveryMethod}>Доставка курьером</span>
                </div>
                
                <div className={scss.deliveryInfo}>
                  <div className={scss.partnerSection}>
                    <span className={scss.partner}>ИНВИТРО</span>
                  </div>
                  <span className={scss.deliveryCost}>499 ₽</span>
                </div>
              </div>
            </div>
          ) : (
            <EmtyBasket />
          )}
        </div>
      </div>
    </div>
  );
}