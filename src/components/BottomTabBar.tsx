/**
 * Bottom tab bar – common component for Boardroom, Accounts, Events, Profile.
 * Use on AccountsScreen, ClaimUsernameScreen, and any screen that needs the main tab navigation.
 */
import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Strings, CommonStyles, Colors, Icons} from '../common';

export type TabId = 'boardroom' | 'accounts' | 'events' | 'profile';

const TAB_ITEMS: {
  id: TabId;
  label: string;
  Icon: React.ComponentType<Record<string, unknown>>;
}[] = [
  {id: 'boardroom', label: Strings.boardroom, Icon: Icons.Boardroom},
  {id: 'accounts', label: Strings.accountsTab, Icon: Icons.Accounts},
  {id: 'events', label: Strings.events, Icon: Icons.Events},
  {id: 'profile', label: Strings.profile, Icon: Icons.Profile},
];

type BottomTabBarProps = {
  activeTab: TabId;
  onTabPress?: (id: TabId) => void;
  paddingBottom?: number;
};

const TAB_BAR_BOTTOM_SPACE = 32;

export default function BottomTabBar({
  activeTab,
  onTabPress,
  paddingBottom = TAB_BAR_BOTTOM_SPACE,
}: BottomTabBarProps): React.JSX.Element {
  return (
    <View style={[styles.wrapper, {paddingBottom}]}>
      <View style={CommonStyles.tabBar}>
        {TAB_ITEMS.map(({id, label, Icon}) => (
          <TouchableOpacity
            key={id}
            style={CommonStyles.tabItem}
            onPress={() => onTabPress?.(id)}
            activeOpacity={0.7}>
            <Icon
              width={20}
              height={20}
              color={activeTab === id ? Colors.tabActive : Colors.tabInactive}
            />
            <Text
              style={[
                CommonStyles.tabLabel,
                activeTab === id && CommonStyles.tabLabelActive,
              ]}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {},
});
