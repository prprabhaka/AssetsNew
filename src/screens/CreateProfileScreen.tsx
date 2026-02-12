/**
 * Create your profile – Age, State, City (dropdowns), Bio (optional).
 * Same header as Claim Username; dropdowns use static data (ages 1–100, US states, cities by state).
 */
import React, {useState, useMemo} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Modal,
  FlatList,
  SafeAreaView,
} from 'react-native';
import {
  Strings,
  Colors,
  Icons,
  FontFamily,
  FontSize,
  CommonStyles,
} from '../common';
import BottomTabBar from '../components/BottomTabBar';
import {AGES, US_STATES, getCitiesForState} from '../common/data/profileDropdownData';

type CreateProfileScreenProps = {
  onContinue: () => void;
};

type DropdownKey = 'age' | 'state' | 'city' | null;

function DropdownButton({
  placeholder,
  value,
  onPress,
  disabled,
}: {
  placeholder: string;
  value: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[styles.dropdownRow, disabled && styles.dropdownRowDisabled]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
    >
      <Text
        style={[styles.dropdownText, !value && styles.dropdownPlaceholder]}
        numberOfLines={1}
      >
        {value || placeholder}
      </Text>
      <View style={styles.dropdownIconWrap}>
        <Icons.DropDown width={11} height={6} color={Colors.textMuted} />
      </View>
    </TouchableOpacity>
  );
}

export default function CreateProfileScreen({
  onContinue,
}: CreateProfileScreenProps): React.JSX.Element {
  const [age, setAge] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [bio, setBio] = useState('');
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);

  const cityOptions = useMemo(
    () => (state ? getCitiesForState(state) : []),
    [state],
  );

  const pickerOptions = useMemo(() => {
    if (openDropdown === 'age') return AGES;
    if (openDropdown === 'state') return US_STATES;
    if (openDropdown === 'city') return cityOptions;
    return [];
  }, [openDropdown, cityOptions]);

  const handleSelect = (item: string) => {
    if (openDropdown === 'age') setAge(item);
    if (openDropdown === 'state') {
      setState(item);
      setCity('');
    }
    if (openDropdown === 'city') setCity(item);
    setOpenDropdown(null);
  };

  const isFormValid =
    age.length > 0 && state.length > 0 && city.length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <View style={styles.headerRow}>
        <View style={CommonStyles.headerLeft}>
          <Icons.Vector width={22} height={22} color={Colors.text} />
          <Text style={[CommonStyles.headerPortfolioText, styles.headerSpacing]}>
            {Strings.boardroom.toUpperCase()}
          </Text>
        </View>
      </View>
      <View style={CommonStyles.sectionLine} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.eyebrow}>{Strings.welcomeToTheTable}</Text>
        <Text style={styles.title}>{Strings.createYourProfile}</Text>

        <DropdownButton
          placeholder={Strings.agePlaceholder}
          value={age}
          onPress={() => setOpenDropdown('age')}
        />
        <DropdownButton
          placeholder={Strings.statePlaceholder}
          value={state}
          onPress={() => setOpenDropdown('state')}
        />
        <DropdownButton
          placeholder={Strings.cityPlaceholder}
          value={city}
          onPress={() => setOpenDropdown('city')}
          disabled={!state}
        />

        <View style={styles.bioRow}>
          <TextInput
            style={styles.bioInput}
            placeholder={Strings.bioPlaceholder}
            placeholderTextColor={Colors.textMuted}
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={3}
          />
        </View>
      </ScrollView>

      <View style={styles.buttonAboveTabBar}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            isFormValid && styles.continueButtonEnabled,
          ]}
          activeOpacity={0.85}
          disabled={!isFormValid}
          onPress={() => isFormValid && onContinue()}
        >
          <Text
            style={[
              styles.continueButtonText,
              isFormValid && styles.continueButtonTextEnabled,
            ]}
          >
            {Strings.continue}
          </Text>
        </TouchableOpacity>
      </View>

      <BottomTabBar activeTab="boardroom" />

      <Modal
        visible={openDropdown !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setOpenDropdown(null)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setOpenDropdown(null)}
        >
          <SafeAreaView style={styles.modalContent}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={e => e.stopPropagation()}
              style={styles.pickerSheet}
            >
              <View style={styles.pickerHeader}>
                <Text style={styles.pickerTitle}>
                  {openDropdown === 'age' && Strings.agePlaceholder}
                  {openDropdown === 'state' && Strings.statePlaceholder}
                  {openDropdown === 'city' && Strings.cityPlaceholder}
                </Text>
                <TouchableOpacity
                  onPress={() => setOpenDropdown(null)}
                  hitSlop={{top: 12, bottom: 12, left: 12, right: 12}}
                >
                  <Text style={styles.pickerDone}>Done</Text>
                </TouchableOpacity>
              </View>
              {openDropdown === 'city' && !state ? (
                <Text style={styles.pickerEmpty}>
                  Select a state first
                </Text>
              ) : (
                <FlatList
                  data={pickerOptions}
                  keyExtractor={item => item}
                  style={styles.pickerList}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      style={styles.pickerItem}
                      onPress={() => handleSelect(item)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.pickerItemText}>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
              )}
            </TouchableOpacity>
          </SafeAreaView>
        </TouchableOpacity>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 64 : 24,
    paddingBottom: 16,
  },
  headerSpacing: {
    marginLeft: 8,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
  },
  eyebrow: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    color: Colors.white,
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: 24,
    color: Colors.white,
    lineHeight: 30,
    marginBottom: 24,
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 12,
  },
  dropdownRowDisabled: {
    opacity: 0.6,
  },
  dropdownText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.white,
  },
  dropdownPlaceholder: {
    color: Colors.textMuted,
  },
  dropdownIconWrap: {
    marginLeft: 8,
  },
  bioRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 24,
    minHeight: 200,
  },
  bioInput: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.white,
    paddingRight: 8,
    minHeight: 68,
    textAlignVertical: 'top',
  },
  bioIcon: {
    alignSelf: 'center',
  },
  bioIconOuter: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bioIconInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.success,
  },
  buttonAboveTabBar: {
    paddingHorizontal: 24,
    marginBottom: 30,
  },
  continueButton: {
    backgroundColor: Colors.cardBg,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
  },
  continueButtonEnabled: {
    backgroundColor: Colors.white,
  },
  continueButtonText: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.sm,
    color: Colors.white,
    letterSpacing: 0.5,
  },
  continueButtonTextEnabled: {
    color: Colors.black,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    maxHeight: '70%',
  },
  pickerSheet: {
    backgroundColor: Colors.cardBg,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
    maxHeight: '100%',
  },
  pickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
  },
  pickerTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.white,
  },
  pickerDone: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.primary,
  },
  pickerList: {
    maxHeight: 320,
  },
  pickerItem: {
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  pickerItemText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.white,
  },
  pickerEmpty: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textMuted,
    padding: 20,
    textAlign: 'center',
  },
});
