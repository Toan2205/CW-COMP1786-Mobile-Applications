import { HikeFormValues } from '../models/Hike';
export type RootStackParamList = {
  Tabs: undefined;
  HikeForm: { hikeId?: number } | undefined;
  ConfirmHike: { values: HikeFormValues; hikeId?: number };
  HikeDetails: { hikeId: number };
};
export type TabParamList = {
  Home: undefined;
  Hikes: undefined;
  Map: undefined;
  Search: undefined;
  Settings: undefined;
};
