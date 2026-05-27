import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native'
import React, { useState, useRef, useEffect } from 'react'

const BaiTap3 = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.92,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleShowResult = () => {
    if (!name.trim() || !age.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ thông tin!');
      return;
    }
    Alert.alert('Kết quả', `Chào ${name}!\nTuổi của bạn là: ${age}`, [
      { text: 'Tuyệt vời', style: 'default' }
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>

          <Animated.View style={[
            styles.headerBox,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]}>
            <Text style={styles.title}>Hello PmodGame</Text>
            <View style={styles.line} />
          </Animated.View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Tên của bạn</Text>
              <TextInput
                style={styles.input}
                placeholder='Ví dụ: Nguyễn Văn A'
                placeholderTextColor="#999"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={[styles.inputGroup, { marginTop: 20 }]}>
              <Text style={styles.label}>Tuổi của bạn</Text>
              <TextInput
                style={styles.input}
                placeholder='Ví dụ: 20'
                placeholderTextColor="#999"
                keyboardType='numeric'
                value={age}
                onChangeText={setAge}
              />
            </View>
          </View>

          <Animated.View style={{ transform: [{ scale: scaleAnim }], width: '100%', alignItems: 'center' }}>
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.button}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              onPress={handleShowResult}
            >
              <Text style={styles.buttonText}>IN KẾT QUẢ</Text>
            </TouchableOpacity>
          </Animated.View>

        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )
}

export default BaiTap3

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  inner: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerBox: {
    marginBottom: 50,
    alignItems: 'center',
  },
  title: {
    fontSize: 45,
    fontWeight: '900',
    color: '#FF4757',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  line: {
    height: 5,
    width: 60,
    backgroundColor: '#FF4757',
    borderRadius: 10,
    marginTop: 5,
  },
  form: {
    width: '100%',
    marginBottom: 40,
  },
  inputGroup: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2F3542',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    backgroundColor: '#F1F2F6',
    color: '#2F3542',
    fontSize: 18,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'transparent',
    // Hiệu ứng đổ bóng nhẹ
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
  },
  button: {
    backgroundColor: '#1E90FF',
    width: '80%',
    paddingVertical: 18,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    // Đổ bóng cho nút
    shadowColor: "#1E90FF",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
  }
})
