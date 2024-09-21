import React from 'react';
import styles from './GameOverModal.module.css';
 
export default function GameOverModal({ onClose, message }) {
    return (
    <>
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.gameOverText}>
         <h2>我的哈基米死了！<br></br>我会死死的盯着Ni的………👁️👁️………👁️👁️……Ni背叛了我，我不会原谅Ni……👁️👁️……👁️👁️……Ni为什么要背叛我👁️👁️……👁️👁️我会死死的盯着Ni的👁️👁️……我会一直看着Ni…👁️👁️👁️👁️👁️带着我的恨…👁️👁️👁️一直看着Ni……👁️👁️👁️👁️我会一直看着Ni……👁️👁️👁️恨着Ni……👁️👁️Ni无法脱身…👁️Ni无法脱身…👁️👁️👁️👁️👁️👁️👁️永远看着Ni…👁️👁️👁️Ni走不了……👁️👁️别想pao…👁️👁️我会永远看着Ni………👁️👁️👁️👁️</h2>
        </div>
      </div>
    </div>
    </>
  );
}