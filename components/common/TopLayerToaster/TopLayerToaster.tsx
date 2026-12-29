'use client';

import { useEffect, useRef } from 'react';
import { Toaster, useToasterStore } from 'react-hot-toast';
import styles from './TopLayerToaster.module.css';

// Modals use the native <dialog>, which covers everything outside the browser's
// top layer. The toaster is a popover raised again for every new toast, so that
// notifications stay visible above an open modal.
export default function TopLayerToaster() {
  const layerRef = useRef<HTMLDivElement>(null);
  const { toasts } = useToasterStore();
  const latestToastId = toasts[0]?.id;

  useEffect(() => {
    const layer = layerRef.current;

    // Browsers without the Popover API still show toasts in the normal flow.
    if (!layer?.showPopover) {
      return;
    }

    if (layer.matches(':popover-open')) {
      layer.hidePopover();
    }

    layer.showPopover();
  }, [latestToastId]);

  return (
    <div ref={layerRef} className={styles.layer} popover="manual">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            padding: '14px 18px',
            color: '#262626',
            background: '#ffffff',
            borderRadius: '15px',
          },
          success: {
            iconTheme: { primary: '#08aa83', secondary: '#ffffff' },
          },
          error: {
            iconTheme: { primary: '#ef2447', secondary: '#ffffff' },
          },
        }}
      />
    </div>
  );
}
