import { useState } from 'react';
import { ProfilePageUI } from '@/wigets/pages/ProfilePageUI';
import { updateUserAsync } from '@/entities/user'
import { useAppDispatch, useAppSelector } from '@/store/hooks.ts';
import { ProfileFormData } from '@/wigets/ProfileInterface';
import NotFoundPage from '@/pages/NotFoundPage';

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.currentUser);

  const [message, setMessage] = useState('');
  const handleSave = async (data: ProfileFormData) => {
    try {
      await dispatch(updateUserAsync(data)).unwrap();
      setMessage('Profile saved.');
    } catch (error) {
      setMessage(typeof error === 'string' ? error : 'Could not save your profile.');
    }
  };

  if (!user) {
    return <NotFoundPage code={500} />
  }

  return <>{message && <p role="status">{message}</p>}<ProfilePageUI user={user} onSave={handleSave} /></>
}
