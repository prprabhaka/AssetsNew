/**
 * Connect Account – bottom sheet with four connection options.
 * Shown when "Add account" is tapped on Prove Yourself screen.
 */
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import {Strings, Colors, Icons, FontFamily, FontSize} from '../common';

const LOGO_SIZE = 25;
const LOGO_OVERLAP = 10;

type ConnectAccountBottomSheetProps = {
  visible: boolean;
  onDismiss: () => void;
  onSelectOption?: (option: string) => void;
};

export default function ConnectAccountBottomSheet({
  visible,
  onDismiss,
  onSelectOption,
}: ConnectAccountBottomSheetProps): React.JSX.Element {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onDismiss}>
      <Pressable style={styles.backdrop} onPress={onDismiss}>
        <Pressable style={styles.sheet} onPress={e => e.stopPropagation()}>
          <View style={styles.handleWrap}>
            <View style={styles.handle} />
          </View>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => onSelectOption?.('centurion')}>
              <View style={styles.cardLogosOverlap}>
                <View style={styles.logoCircleWrap}>
                  <Icons.Centurion1 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
                <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
                  <Icons.Centurion2 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
              </View>
              <Text style={styles.cardTitle}>{Strings.connectCenturionOrPalladium}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => onSelectOption?.('bank')}>
              <View style={styles.cardLogosOverlap}>
                <View style={styles.logoCircleWrap}>
                  <Icons.Bank1 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
                <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
                  <Icons.Bank2 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
                <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
                  <Icons.Bank3 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
              </View>
              <Text style={styles.cardTitle}>{Strings.connectBankAccounts}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => onSelectOption?.('brokerage')}>
              <View style={styles.cardLogosOverlap}>
                <View style={styles.logoCircleWrap}>
                  <Icons.Brokerage1 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
                <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
                  <Icons.Brokerage2 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
                <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
                  <Icons.Brokerage3 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
              </View>
              <Text style={styles.cardTitle}>{Strings.connectBrokerageAccounts}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => onSelectOption?.('crypto')}>
              <View style={styles.cardLogosOverlap}>
                <View style={styles.logoCircleWrap}>
                  <Icons.Crypto1 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
                <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
                  <Icons.Crypto2 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
                <View style={[styles.logoCircleWrap, styles.logoOverlap]}>
                  <Icons.Crypto3 width={LOGO_SIZE} height={LOGO_SIZE} />
                </View>
              </View>
              <Text style={styles.cardTitle}>{Strings.addCryptoWallets}</Text>
            </TouchableOpacity>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.backgroundSecondary,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  handleWrap: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 8,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.cardBorder,
  },
  scroll: {
    maxHeight: 400,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 34,
  },
  card: {
    backgroundColor: 'transparent',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    justifyContent: 'center',
    height: 79,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  cardLogosOverlap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    marginLeft: 4,
  },
  logoCircleWrap: {
    borderRadius: 999,
    overflow: 'hidden',
  },
  logoOverlap: {
    marginLeft: -LOGO_OVERLAP,
  },
  cardTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.white,
  },
});
