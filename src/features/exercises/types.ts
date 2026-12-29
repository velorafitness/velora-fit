export interface ExerciseFilterState {
  query: string;
  category: ExerciseCategory | 'all';
  noEquipment: boolean;
  homeFriendly: boolean;
  noJump: boolean;
  beginnerFriendly: boolean;
  favoritesOnly: boolean;
  recentOnly: boolean;
}

export function emptyFilter(): ExerciseFilterState {
  return {
    query: '',
    category: 'all',
    noEquipment: false,
    homeFriendly: false,
    noJump: false,
    beginnerFriendly: false,
    favoritesOnly: false,
    recentOnly: false
  };
}
