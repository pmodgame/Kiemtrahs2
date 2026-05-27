import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native'; // Thay Button bằng TouchableOpacity

// Định nghĩa kiểu dữ liệu cho Props (dành cho TypeScript)
interface Props {
  name: string;
  age: number;
}

const BaiTap1: React.FC<Props> = ({ name, age }) => {

  const handlePress = () => {
    // Hiển thị Alert khi nhấn nút
    Alert.alert('Thông báo', `Hello ${name}`);
  };

  return (
    <View style={styles.container}>
      {/* Hiển thị tên và tuổi chính giữa màn hình */}
      <Text style={styles.text}>
        Hello {name},  tuổi của mình là {age}
      </Text>

      {/* Nút bấm */}
      <TouchableOpacity style={styles.customButton} onPress={handlePress}>
        <Text style={styles.buttonText}>Nhấn vào đây</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e1f5fe',
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  // THÊM STYLE CHO NÚT MỚI Ở ĐÂY
  customButton: {
    backgroundColor: '#01579b', // Màu xanh cũ của bạn
    width: '60%',               // Độ rộng nút
    paddingVertical: 12,        // Độ dày trên dưới

    // --- ĐÂY LÀ PHẦN BẠN CẦN ---
    borderRadius: 20,           // Số càng lớn góc càng tròn
    // ---------------------------

    alignItems: 'center',       // Căn chữ ra giữa nút
    justifyContent: 'center',
    elevation: 3,               // Tạo độ nổi (đổ bóng) trên Android
  },
  buttonText: {
    color: '#fff',              // Chữ màu trắng
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BaiTap1;