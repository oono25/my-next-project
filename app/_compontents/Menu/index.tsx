import Link from 'next/link';
import Image from 'next/image';
import styles from './index.module.css';

export default function Menu() {
    return (
        <div>
            <nav className={styles.menu}>
                <ul className={styles.menuList}>
                    <li>
                        <Link href="/news">ニュース</Link>
                    </li>
                    <li>
                        <Link href="/members">メンバー</Link>
                    </li>
                    <li>
                        <Link href="/contact">お問合せ</Link>
                    </li>
                </ul>
            </nav>
            <botton className={styles.menuBottom}>
                <Image 
                    src='/menu-icon.svg' 
                    alt='メニュー' 
                    width={24} 
                    height={24}/>
            </botton>
        </div>
    );
}