/**
 * Prove Yourself for Access – 2nd screen after Plaid Connect Flow.
 * Shows progress, connected accounts, Add Account, and Swipe to Unlock.
 */
import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import {Strings, Colors, Icons, FontFamily, FontSize} from '../common';
import ConnectAccountBottomSheet from './ConnectAccountBottomSheet';

const MOCK_ACCOUNTS = [
  {name: 'Chase', mask: '5690', balance: '$24,321.64', Icon: Icons.Chase},
  {name: 'Robinhood', mask: '2234', balance: '$975,678.36', Icon: Icons.Robinhood},
];

type ProveYourselfAccessScreenProps = {
  onBack: () => void;
  onUnlock?: () => void;
  onAddAccount?: () => void;
};

export default function ProveYourselfAccessScreen({
  onBack,
  onUnlock,
  onAddAccount,
}: ProveYourselfAccessScreenProps): React.JSX.Element {
  const [showAddAccountSheet, setShowAddAccountSheet] = useState(false);
  const [swipeButtonEnabled, setSwipeButtonEnabled] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
          hitSlop={{top: 12, bottom: 12, left: 12, right: 12}}
          activeOpacity={0.7}>
          <Icons.ChevronLeft width={24} height={24} color={Colors.white} />
        </TouchableOpacity>

        <Text style={styles.eyebrow}>{Strings.proveYourselfForAccess}</Text>
        <View style={styles.progressRow}>
          <Text style={styles.progressText}>
            {Strings.progressAmount} / {Strings.progressTarget}
          </Text>
          <Text style={styles.progressPercent}>{Strings.progressPercent}</Text>
        </View>

        {MOCK_ACCOUNTS.map((account, index) => {
          const AccountIcon = account.Icon;
          return (
            <View key={index} style={styles.accountCard}>
              <View style={styles.accountIconWrap}>
                <AccountIcon width={28} height={28} />
              </View>
              <Text style={styles.accountName} numberOfLines={1}>
                {account.name} {Strings.accountMask} {account.mask}
              </Text>
              <Text style={styles.accountBalance}>{account.balance}</Text>
            </View>
          );
        })}

        <TouchableOpacity
          style={styles.addAccountButton}
          activeOpacity={0.85}
          onPress={() => setShowAddAccountSheet(true)}>
          <Text style={styles.addAccountText}>{Strings.addAccount}</Text>
          <View style={styles.addAccountIconWrap}>
            <Icons.Plus width={20} height={20} color={Colors.buttonAddAccountText} />
          </View>
        </TouchableOpacity>

        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={[styles.swipeButton, swipeButtonEnabled && styles.swipeButtonEnabled]}
            activeOpacity={0.9}
            onPress={() => swipeButtonEnabled && onUnlock?.()}>
            <View style={styles.swipeIconWrap}>
              <Icons.SwipeAssets width={42} height={42} />
            </View>
            <Text style={styles.swipeText}>{Strings.swipeToUnlockAssets}</Text>
          </TouchableOpacity>

          <Text style={styles.disclaimer}>{Strings.plaidDisclaimer}</Text>
        </View>
      </ScrollView>

      <ConnectAccountBottomSheet
        visible={showAddAccountSheet}
        onDismiss={() => setShowAddAccountSheet(false)}
        onSelectOption={() => {
          setShowAddAccountSheet(false);
          setSwipeButtonEnabled(true);
          onAddAccount?.();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 48,
  },
  bottomSection: {
    marginTop: 'auto',
    paddingBottom: 30,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  eyebrow: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    color: Colors.white,
    letterSpacing: 1,
    marginBottom: 8,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 24,
    gap: 6,
  },
  progressText: {
    fontFamily: FontFamily.bold,
    fontSize: 24,
    color: Colors.white,
  },
  progressPercent: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.error,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    height: 50,
  },
  accountIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  accountName: {
    flex: 1,
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.text,
  },
  accountBalance: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.text,
  },
  addAccountButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.buttonAddAccount,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginTop: 8,
    marginBottom: 24,
    height: 50,
  },
  addAccountText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.buttonAddAccountText,
    marginLeft: 16,
    marginRight: 168,
  },
  addAccountIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swipeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.textMuted,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 24,
    height: 50,
    borderWidth: 1,
  },
  swipeButtonEnabled: {
    backgroundColor: Colors.white,
  },
  swipeIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  swipeText: {
    fontFamily: FontFamily.fragmentMonoRegular,
    fontSize: FontSize.md,
    color: Colors.black,
    letterSpacing: 0.5,
  },
  disclaimer: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.white,
    lineHeight: 16,
  },
});
