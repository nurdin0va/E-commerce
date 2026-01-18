import scss from "./Cards.module.scss";
interface ImageTitle {
img:string,
title:string
}
export  function Cards({img,title}:ImageTitle) {
  return (
    <div className={scss.container}>
        <div className={scss.mainContainer}>
            <div className={scss.cards}>
                <div className={scss.card}>
                    <img src={img} alt={title} />
                    <p>{title}</p>
                </div>
            </div>
        </div>
      </div>
  );
}