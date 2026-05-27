import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import LightControl from './LightControl';

/**
 * --- QUAN HỆ CHA - CON (PARENT - CHILD RELATIONSHIP) ---
 *
 * 1. COMPONENT CHA (ParentControl):
 *    - Quản lý trạng thái logic (useState) của toàn bộ ứng dụng.
 *    - Truyền dữ liệu XUỐNG cho Con (Props).
 *    - Nhận phản hồi TỪ CON (Callback Function) để cập nhật lại State.
 */

const ParentControl = () => {
  // --- MỤC 3: Quản lý State tại Cha ---
  const [isOn, setIsOn] = useState<boolean>(false);
  const [brightness, setBrightness] = useState<number>(50);

  // --- MỤC 5: Các hàm xử lý (Callbacks) gửi cho Con ---
  const handleToggle = () => setIsOn(!isOn);
  const handleIncrease = () => isOn && setBrightness(b => Math.min(b + 10, 100));
  const handleDecrease = () => isOn && setBrightness(b => Math.max(b - 10, 0));

  // Logic Theme: Toàn bộ nền sẽ tối sầm khi brightness thấp
  const themeBg = isOn
    ? `rgba(255, 235, 59, ${0.05 + (brightness / 100) * 0.95})`
    : '#050505';

  return (
    <View style={[styles.mainWrapper, { backgroundColor: themeBg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <View style={[
          styles.headerBox,
          {
            // Làm cho Header trong suốt hơn để hòa vào nền
            backgroundColor: isOn ? `rgba(255, 255, 255, ${brightness / 400})` : 'rgba(30, 30, 30, 0.5)',
            // GỠ BỎ VIỀN VÀNG
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }
        ]}>
          <Text style={[styles.headerTitle, { color: isOn && brightness > 40 ? '#000' : '#90CAF9' }]}>
            ===== COMPONENT CHA (BỘ NÃO) =====
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>NGUỒN</Text>
              <Text style={[styles.statValue, { color: isOn ? '#4CAF50' : '#F44336' }]}>
                {isOn ? 'ON' : 'OFF'}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>CÔNG SUẤT</Text>
              <Text style={[styles.statValue, { color: isOn && brightness > 40 ? '#000' : '#eee' }]}>
                {isOn ? brightness : 0}W
              </Text>
            </View>
          </View>
        </View>

        {/* --- MỤC 4 & 5: LIÊN KẾT TRUYỀN DỮ LIỆU --- */}
        <LightControl
          isOn={isOn}                     // Truyền dữ liệu (Mục 4)
          brightness={brightness}         // Truyền dữ liệu (Mục 4)
          onToggle={handleToggle}         // Truyền hàm callback (Mục 5)
          onIncrease={handleIncrease}     // Truyền hàm callback (Mục 5)
          onDecrease={handleDecrease}     // Truyền hàm callback (Mục 5)
        />

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainWrapper: { flex: 1 },
  scrollContent: { padding: 20, paddingTop: 40, alignItems: 'center' },
  headerBox: {
    width: '100%',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 30,
    elevation: 5,
  },
  headerTitle: { fontSize: 14, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statLabel: { fontSize: 10, color: '#888', marginBottom: 5, fontWeight: 'bold' },
  statValue: { fontSize: 20, fontWeight: '900' },
});

export default ParentControl;
