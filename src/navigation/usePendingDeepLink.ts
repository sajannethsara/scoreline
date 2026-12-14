import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '../app/store/hooks';
import { setPendingTeamId } from '../features/auth/authSlice';

/** Opens a team that was deep-linked before the user signed in. Mounted inside the authed stack. */
export const usePendingDeepLink = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const pendingTeamId = useAppSelector((s) => s.auth.pendingTeamId);

  useEffect(() => {
    if (!pendingTeamId) return;
    dispatch(setPendingTeamId(null));
    navigation.navigate('App', { screen: 'TeamDetails', params: { teamId: pendingTeamId } });
  }, [pendingTeamId, dispatch, navigation]);
};
