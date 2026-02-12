/**
 * Plaid Connect Flow – 1st screen: placeholder shown after selecting a deposit method.
 * Calls onDismiss after 2 seconds to navigate to the prove-yourself content screen.
 */
import React, {useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Strings, Colors, FontFamily, FontSize} from '../common';

type PlaidConnectFlowScreenProps = {
  onDismiss: () => void;
};

export default function PlaidConnectFlowScreen({
  onDismiss,
}: PlaidConnectFlowScreenProps): React.JSX.Element {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{Strings.plaidConnectFlow}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.white,
  },
});
