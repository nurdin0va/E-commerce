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
              <h1 className={scss.title}>Корзина</h1>
              
              <div className={scss.productCard}>
                <div className={scss.productHeader}>
                  <h3 className={scss.productName}>Apple BYZ S852I</h3>
                  <p className={scss.productPrice}>2 927 ₽</p>
                </div>
                
                <div className={scss.quantitySection}>
                  <div className={scss.multiplyRow}>
                    <span className={scss.multiply}>396.21 × 18</span>
                  </div>
                  <div className={scss.quantityRow}>
                    <div className={scss.quantityControls}>
                      <button className={scss.quantityBtn}>−</button>
                      <span className={scss.quantityValue}>1</span>
                      <button className={scss.quantityBtn}>+</button>
                    </div>
                    <span className={scss.totalPrice}>2 927 ₽</span>
                  </div>
                </div>
              </div>
              
              <div className={scss.divider}></div>
              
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
              
              <div className={scss.divider}></div>
              
              <div className={scss.footerSection}>
                <div className={scss.totalSection}>
                  <h3 className={scss.totalLabel}>итого</h3>
                  <h3 className={scss.totalAmount}>Т 3 426 ₽</h3>
                </div>
                
                <button className={scss.checkoutButton}>Перейти к оформлению</button>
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