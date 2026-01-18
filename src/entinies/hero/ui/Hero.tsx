import Image from "next/image";
import scss from "./Hero.module.scss";

export default function Hero() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.rigth}>
            <h1>Аксессуары для <br />
Iphone 13 Pro Max</h1>
          </div>
          <div className={scss.lift}>
<img src="/iphone.png" alt="iphone" />
          </div>
        </div>
      </div>
    </div>
  );
}