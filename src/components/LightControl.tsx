import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

/**
 * ============================================================
 * GIẢI THÍCH CÁCH HOẠT ĐỘNG CỦA BÓNG ĐÈN (QUAN HỆ CHA - CON)
 * ============================================================
 *
 * 1. TRUYỀN DỮ LIỆU XUỐNG (Cha -> Con) bằng PROPS:
 *    - Cha (ParentControl) nắm giữ "Bộ não" là State (isOn, brightness).
 *    - Cha gửi 2 thông tin này xuống cho Con (LightControl) để Con biết khi nào
 *      phải hiện bóng đèn sáng và độ sáng là bao nhiêu %.
 *    - Con chỉ việc "nghe lời" và hiển thị, không thể tự đổi State này trực tiếp.
 *
 * 2. TRUYỀN THAO TÁC LÊN (Con -> Cha) bằng CALLBACK:
 *    - Khi bạn nhấn nút [+], Con không tự tăng số. Nó thực hiện "gọi điện"
 *      cho Cha thông qua hàm: props.onIncrease().
 *    - Cha nhận được "cuộc gọi", tự thực hiện phép tính (+10) vào bộ não (State).
 *    - Khi State thay đổi, Cha tự động gửi lại con số mới xuống cho Con hiển thị.
 *
 * 3. HIỆU ỨNG ÁNH SÁNG TOÀN CẢNH:
 *    - Vì Cha nắm giữ độ sáng, nên Cha dùng số đó để đổi màu nền của CẢ MÀN HÌNH.
 *    - Kết quả: Khi bạn bấm nút ở Con, cả căn phòng (giao diện Cha) cũng sáng/tối theo.
 * ============================================================
 */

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
  // THIẾT KẾ ĐỘNG: Nền Card mờ dần theo độ sáng để không bị "Khung trắng"
  const cardBg = isOn
    ? `rgba(255, 255, 255, ${0.05 + (brightness / 100) * 0.15})`
    : 'rgba(255, 255, 255, 0.02)';

  // Chữ tự đổi màu: Sáng rực thì chữ đen, tối thì chữ trắng
  const activeTextColor = isOn && brightness > 40 ? '#000' : '#FFF';

  return (
    <View style={[
        styles.card,
        {
            backgroundColor: cardBg,
            // ĐÃ GỠ VIỀN VÀNG: Thay bằng viền trắng mờ để hòa quyện vào theme dark
            borderColor: isOn ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)'
        }
    ]}>
      <Text style={[styles.cardTitle, { color: isOn && brightness > 50 ? '#555' : '#888' }]}>
        ===== COMPONENT CON (GIAO DIỆN PHỤ) =====
      </Text>

      {/* Khu vực bóng đèn với hiệu ứng hào quang */}
      <View style={styles.bulbWrapper}>
        {isOn && (
          <View style={[
            styles.glow,
            {
              opacity: (brightness / 100) * 0.8,
              transform: [{ scale: 0.6 + (brightness / 100) * 1.8 }],
              backgroundColor: '#FFEB3B',
            }
          ]} />
        )}
        <Image
          source={isOn ? { uri: 'bongbat' } : { uri: 'bongtat' }}
          style={[styles.bulbImage, { opacity: isOn ? 1 : 0.8 }]}
          resizeMode="contain"
        />
      </View>

      <View style={styles.infoSection}>
        <Text style={[styles.statusText, { color: isOn ? '#4CAF50' : '#F44336' }]}>
          {isOn ? '🟢 HỆ THỐNG ĐANG CHIẾU SÁNG' : '🔴 HỆ THỐNG ĐÃ NGẮT ĐIỆN'}
        </Text>
        <Text style={[styles.brightnessText, { color: activeTextColor }]}>
          CƯỜNG ĐỘ NHẬN TỪ CHA: {isOn ? brightness : 0}%
        </Text>
      </View>

      {/* Hệ thống nút bấm điều khiển */}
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

const styles = StyleSheet.create({
  card: { width: width - 40, padding: 25, borderRadius: 35, borderWidth: 1, alignItems: 'center', elevation: 5 },
  cardTitle: { fontSize: 10, fontWeight: 'bold', marginBottom: 20, letterSpacing: 1.5 },
  bulbWrapper: { width: 220, height: 220, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  bulbImage: { width: '90%', height: '90%', zIndex: 5 },
  glow: { position: 'absolute', width: 100, height: 100, borderRadius: 50, zIndex: 1, shadowColor: '#FFEB3B', shadowRadius: 100, shadowOpacity: 1, elevation: 30 },
  infoSection: { alignItems: 'center', marginBottom: 20 },
  statusText: { fontSize: 14, fontWeight: 'bold', marginBottom: 5 },
  brightnessText: { fontSize: 24, fontWeight: '900' },
  actionContainer: { width: '100%', alignItems: 'center' },
  powerBtn: { width: '100%', paddingVertical: 18, borderRadius: 20, alignItems: 'center', marginBottom: 25, elevation: 5 },
  powerBtnOn: { backgroundColor: '#4CAF50' },
  powerBtnOff: { backgroundColor: '#F44336' },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
  adjustRow: { flexDirection: 'row', gap: 40 },
  roundBtn: { width: 75, height: 75, borderRadius: 20, backgroundColor: '#0288D1', justifyContent: 'center', alignItems: 'center', elevation: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  btnDisabled: { backgroundColor: '#333', opacity: 0.5 },
  roundBtnText: { color: '#FFF', fontSize: 45, fontWeight: '300' },
});

export default LightControl;
