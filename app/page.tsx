import styles from './page.module.css';

export default  function HomePage() {
  const name ='世界';
  return (
    <main>
      <h1 className={styles.title}>テクノロジーの力で{name}を変える</h1>
      <p className={styles.description}>私たちは市場をリードしているグローバルテックカンパニーです。</p>
    </main>
  );
}