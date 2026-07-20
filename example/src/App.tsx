import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  View,
} from 'react-native';
import BasicExample from './BasicExample';
import ServerDrivenExample from './ServerDrivenExample';
import CustomRenderExample from './CustomRenderExample';
import ImperativeExample from './ImperativeExample';

type Tab = 'basic' | 'server' | 'custom' | 'imperative';

export default function App() {
  const [tab, setTab] = useState<Tab>('basic');

  const tabs: { key: Tab; label: string }[] = [
    { key: 'basic', label: 'Basic' },
    { key: 'server', label: 'Server' },
    { key: 'custom', label: 'Custom' },
    { key: 'imperative', label: 'Ref API' },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.tabs}>
        {tabs.map(t => (
          <TouchableOpacity
            key={t.key}
            onPress={() => setTab(t.key)}
            style={[styles.tab, tab === t.key && styles.activeTab]}>
            <Text style={[styles.tabText, tab === t.key && styles.activeTabText]}>
              {t.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {tab === 'basic' && <BasicExample />}
        {tab === 'server' && <ServerDrivenExample />}
        {tab === 'custom' && <CustomRenderExample />}
        {tab === 'imperative' && <ImperativeExample />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0D0D1A' },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A4A',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#FFD700' },
  tabText: { color: '#A0A0C0', fontSize: 13 },
  activeTabText: { color: '#FFD700', fontWeight: 'bold' },
  content: { flexGrow: 1, padding: 20, alignItems: 'center' },
});
