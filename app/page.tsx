
import styles from "./page.module.css";
import Image from "next/image";


type News = {
  id: string;
  title: string;
  category: {
    name: string;
  };
  publishedAt: string;
  createdAt: string;
};

const data ={
  contents: News[] } =
  contents
}
export default function Home() {
  return (
    <section className={styles.top}>
      <div>
        <h1 className="title">テクノロジーの力で世界を変える</h1>
        <p className="description">私たちは市場をリードしているグローバルテックカンパニーです。</p>
      </div>
      <img className={styles.bgimg} src="/img-mv.jpg" alt="" width={4000} height={1200}/>
    </section>
  );
}