import { useState } from 'react';
import toast from 'react-hot-toast';
import { addFavorite, removeFavorite } from '@/redux/auth/authSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  addNoticeToFavorites,
  removeNoticeFromFavorites,
} from '@/services/notices';
import type { Notice } from '@/types/notices';
import { getErrorMessage } from '@/utils/getErrorMessage';

export function useFavoriteToggle() {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(
    (state) => state.auth.user?.noticesFavorites,
  );
  const [updatingNoticeId, setUpdatingNoticeId] = useState<string | null>(null);

  const [isCongratsOpen, setIsCongratsOpen] = useState(false);

  const isFavorite = (noticeId: string) =>
    favorites?.some((notice) => notice._id === noticeId) ?? false;

  const toggleFavorite = async (notice: Notice) => {
    try {
      setUpdatingNoticeId(notice._id);

      if (isFavorite(notice._id)) {
        await removeNoticeFromFavorites(notice._id);
        dispatch(removeFavorite(notice._id));
        toast.success('Оголошення видалено з улюблених.');
      } else {
        const isFirstFavorite = !favorites?.length;

        await addNoticeToFavorites(notice._id);
        dispatch(addFavorite(notice));

        if (isFirstFavorite) {
          setIsCongratsOpen(true);
        } else {
          toast.success('Оголошення додано до улюблених.');
        }
      }
    } catch (error) {
      toast.error(
        getErrorMessage(error, 'Не вдалося оновити список улюблених.'),
      );
    } finally {
      setUpdatingNoticeId(null);
    }
  };

  return {
    isFavorite,
    toggleFavorite,
    updatingNoticeId,
    isCongratsOpen,
    closeCongrats: () => setIsCongratsOpen(false),
  };
}
