import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, SafeAreaView, StatusBar, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// --- COMPONENT CON (LightControl) ---
interface LightControlProps {
  isOn: boolean;
  brightness: number;
  onToggle: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}

const LightControl: React.FC<LightControlProps> = ({
  isOn, brightness, onToggle, onIncrease, onDecrease
}) => {
  return (
    <View style={[styles.card, isOn ? styles.cardLight : styles.cardDark]}>
      <Text style={[styles.cardTitle, { color: isOn ? '#333' : '#bbb' }]}>
        BẢNG ĐIỀU KHIỂN THIẾT BỊ
      </Text>

      {/* Khu vực hiển thị bóng đèn */}
      <View style={styles.bulbWrapper}>
        {/* Hiệu ứng hào quang (Glow) nằm phía sau ảnh */}
        {isOn && (
          <View style={[
            styles.glow,
            {
              opacity: (brightness / 100) * 0.8,
              transform: [{ scale: 0.6 + (brightness / 100) * 1.4 }],
              backgroundColor: '#FFEB3B',
            }
          ]} />
        )}

        {/* SỬ DỤNG ẢNH CỦA BẠN */}
        <Image
          source={isOn ? { uri: 'bongbat' } : { uri: 'bongtat' }}
          style={[
            styles.bulbImage,
            // Chỉnh lại opacity khi tắt để ảnh không bị chìm hoàn toàn vào nền đen
            { opacity: isOn ? 1 : 0.8 }
          ]}
          resizeMode="contain"
        />
      </View>

      <View style={styles.infoSection}>
        <Text style={[styles.statusText, { color: isOn ? '#2E7D32' : '#FF5252' }]}>
          {isOn ? 'HỆ THỐNG: ĐANG BẬT' : 'HỆ THỐNG: ĐÃ NGẮT'}
        </Text>
        <Text style={[styles.brightnessText, { color: isOn ? '#000' : '#FFF' }]}>
          CƯỜNG ĐỘ: {isOn ? brightness : 0}%
        </Text>
      </View>

      {/* Thanh hiển thị mức độ sáng */}
      <View style={styles.progressBarBg}>
        <View style={[
          styles.progressBarFill,
          {
            width: `${isOn ? brightness : 0}%`,
            backgroundColor: isOn ? '#FFD600' : '#444',
          }
        ]} />
      </View>

      {/* Hệ thống nút bấm */}
      <View style={styles.actionContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.powerBtn, isOn ? styles.powerBtnOff : styles.powerBtnOn]}
          onPress={onToggle}
        >
          <Text style={styles.btnText}>{isOn ? 'TẮT NGUỒN' : 'BẬT NGUỒN'}</Text>
        </TouchableOpacity>

        <View style={styles.adjustRow}>
          <TouchableOpacity
            style={[styles.roundBtn, (!isOn || brightness <= 0) && styles.btnDisabled]}
            onPress={onDecrease}
            disabled={!isOn}
          >
            <Text style={styles.roundBtnText}>-</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roundBtn, (!isOn || brightness >= 100) && styles.btnDisabled]}
            onPress={onIncrease}
            disabled={!isOn}
          >
            <Text style={styles.roundBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// --- COMPONENT CHA ---
const KiemTraHS2 = () => {
  const [isOn, setIsOn] = useState<boolean>(false);
  const [brightness, setBrightness] = useState<number>(50);

  const handleToggle = () => setIsOn(!isOn);
  const handleIncrease = () => isOn && setBrightness(b => Math.min(b + 10, 100));
  const handleDecrease = () => isOn && setBrightness(b => Math.max(b - 10, 0));

  // --- CƠ CHẾ THEME TOÀN DIỆN ---
  // Khi tắt: Màu đen xám sâu (#121212) để vẫn thấy được lờ mờ các khối
  // Khi bật: Nền vàng rực rỡ, alpha (độ đậm) thay đổi trực tiếp theo brightness
  const themeBg = isOn
    ? `rgba(255, 235, 59, ${0.1 + (brightness / 100) * 0.9})`
    : '#121212';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: isOn ? themeBg : '#000' }]}>
      <StatusBar barStyle={isOn ? 'dark-content' : 'light-content'} backgroundColor={isOn ? themeBg : '#000'} />
      <View style={[styles.mainBg, { backgroundColor: themeBg }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>

          <View style={[
            styles.headerBox,
            {
              backgroundColor: isOn ? 'rgba(255,255,255,0.7)' : '#1e1e1e',
              borderColor: isOn ? '#FFD600' : '#444'
            }
          ]}>
            <Text style={[styles.headerTitle, { color: isOn ? '#1565C0' : '#90CAF9' }]}>
              QUẢN LÝ ÁNH SÁNG TOÀN CẢNH
            </Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>TRẠNG THÁI</Text>
                <Text style={[styles.statValue, { color: isOn ? '#4CAF50' : '#F44336' }]}>
                  {isOn ? 'ONLINE' : 'OFFLINE'}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>CÔNG SUẤT</Text>
                <Text style={[styles.statValue, { color: isOn ? '#333' : '#eee' }]}>
                  {isOn ? brightness : 0}W
                </Text>
              </View>
            </View>
          </View>

          <LightControl
            isOn={isOn}
            brightness={brightness}
            onToggle={handleToggle}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
          />

          {!isOn && (
            <Text style={styles.darkRoomHint}>Căn phòng đang tối, hãy bật điện...</Text>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  mainBg: { flex: 1 },
  scrollContent: { padding: 20, paddingTop: 40, alignItems: 'center', flexGrow: 1 },

  headerBox: {
    width: '100%',
    padding: 20,
    borderRadius: 20,
    borderWidth: 2,
    marginBottom: 30,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  headerTitle: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginBottom: 15, letterSpacing: 1 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statLabel: { fontSize: 10, color: '#888', marginBottom: 5, fontWeight: 'bold' },
  statValue: { fontSize: 20, fontWeight: '900' },

  card: {
    width: width - 40,
    padding: 25,
    borderRadius: 35,
    borderWidth: 2,
    alignItems: 'center',
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
  },
  cardLight: { backgroundColor: 'rgba(255,255,255,0.85)', borderColor: '#FFD600' },
  cardDark: { backgroundColor: '#1e1e1e', borderColor: '#333' },

  cardTitle: { fontSize: 11, fontWeight: 'bold', marginBottom: 20, letterSpacing: 1 },
  bulbWrapper: {
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  bulbImage: { width: '100%', height: '100%', zIndex: 5 },
  glow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    zIndex: 1,
    shadowColor: '#FFEB3B',
    shadowRadius: 100,
    shadowOpacity: 1,
    elevation: 30,
  },

  infoSection: { alignItems: 'center', marginBottom: 20 },
  statusText: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  brightnessText: { fontSize: 32, fontWeight: '900' },

  progressBarBg: {
    width: '100%',
    height: 16,
    backgroundColor: 'rgba(128,128,128,0.2)',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 30,
  },
  progressBarFill: { height: '100%', borderRadius: 8 },

  actionContainer: { width: '100%', alignItems: 'center' },
  powerBtn: {
    width: '100%',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 25,
    elevation: 5
  },
  powerBtnOn: { backgroundColor: '#2E7D32' },
  powerBtnOff: { backgroundColor: '#D32F2F' },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },

  adjustRow: { flexDirection: 'row', gap: 30 },
  roundBtn: {
    width: 75,
    height: 75,
    borderRadius: 20,
    backgroundColor: '#0288D1',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  btnDisabled: { backgroundColor: '#333', opacity: 0.5, borderColor: '#222' },
  roundBtnText: { color: '#FFF', fontSize: 45, fontWeight: '300' },

  darkRoomHint: { marginTop: 30, color: '#666', fontStyle: 'italic', fontWeight: 'bold' },
});

export default KiemTraHS2;
