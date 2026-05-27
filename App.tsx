import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
// --- MỤC 1 & 2: App.tsx gọi và hiển thị đúng component cha ParentControl ---
import ParentControl from './src/components/ParentControl';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ParentControl />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
});

export default App;
