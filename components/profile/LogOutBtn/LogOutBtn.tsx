'use client';

import { useState } from 'react';
import Icon from '@/components/common/Icon/Icon';
import ModalApproveAction from '@/components/common/ModalApproveAction/ModalApproveAction';
import styles from './LogOutBtn.module.css';

export default function LogOutBtn() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={styles.button}
        onClick={() => setIsModalOpen(true)}
      >
        <Icon name="log-out" size={18} strokeWidth={1.8} />
        <span>Log out</span>
      </button>

      <ModalApproveAction
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
