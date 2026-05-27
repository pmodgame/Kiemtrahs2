import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';

const BaiTap5 = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState<string | null>(null);
  const [result, setResult] = useState<string>('');

  const parseNumbers = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult('VUI LÒNG NHẬP SỐ!');
      return null;
    }

    return { numA, numB };
  };

  const handleCalculate = () => {
    const values = parseNumbers();
    if (!values) return;
    if (!operation) {
        setResult('CHỌN PHÉP TOÁN!');
        return;
    }

    const { numA, numB } = values;
    let output = '';

    switch (operation) {
      case 'add':
        output = `TỔNG: ${numA + numB}`;
        break;
      case 'subtract':
        output = `HIỆU: ${numA - numB}`;
        break;
      case 'multiply':
        output = `TÍCH: ${numA * numB}`;
        break;
      case 'divide':
        output = numB === 0 ? 'LỖI CHIA 0!' : `THƯƠNG: ${Math.round((numA / numB) * 100) / 100}`;
        break;
      case 'compare':
        output =
          numA > numB
            ? `LỚN NHẤT: ${numA}`
            : numA < numB
            ? `LỚN NHẤT: ${numB}`
            : 'BẰNG NHAU!';
        break;
      default:
        output = 'KHÔNG HỢP LỆ!';
    }
    setResult(output);
  };

  const operations = [
    { label: 'CỘNG (+)', value: 'add' },
    { label: 'TRỪ (-)', value: 'subtract' },
    { label: 'NHÂN (x)', value: 'multiply' },
    { label: 'CHIA (/)', value: 'divide' },
    { label: 'SO SÁNH (>)', value: 'compare' },
  ];

  return (
    <View style={styles.outerContainer}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerBox}>
          <Text style={styles.title}>SUPER CALCULATOR</Text>
        </View>

        <View style={styles.inputWrapper}>
          <Text style={styles.pixelLabel}>GIÁ TRỊ A:</Text>
          <TextInput
            style={styles.input}
            placeholder="NHẬP SỐ A"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={a}
            onChangeText={setA}
          />
        </View>

        <View style={styles.inputWrapper}>
          <Text style={styles.pixelLabel}>GIÁ TRỊ B:</Text>
          <TextInput
            style={styles.input}
            placeholder="NHẬP SỐ B"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={b}
            onChangeText={setB}
          />
        </View>

        <View style={styles.radioContainer}>
          <Text style={styles.pixelLabel}>PHÉP TOÁN:</Text>
          <View style={styles.radioGroup}>
            {operations.map((op) => (
              <TouchableOpacity
                key={op.value}
                style={styles.radioItem}
                onPress={() => setOperation(op.value)}
                activeOpacity={0.8}
              >
                <View style={[styles.radioCircle, operation === op.value && styles.radioCircleSelected]}>
                  {operation === op.value && <View style={styles.radioDot} />}
                </View>
                <Text style={[styles.radioLabel, operation === op.value && styles.radioLabelSelected]}>
                  {op.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.calcButton} onPress={handleCalculate} activeOpacity={0.9}>
          <Text style={styles.calcButtonText}>BẮT ĐẦU TÍNH</Text>
        </TouchableOpacity>

        {result !== '' && (
          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>KẾT QUẢ:</Text>
            <Text style={styles.resultText}>{result}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default BaiTap5;

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#5C94FC', // Mario Sky Blue
  },
  container: {
    padding: 20,
    alignItems: 'center',
    flexGrow: 1,
  },
  headerBox: {
    backgroundColor: '#E52521', // Mario Red
    padding: 10,
    borderWidth: 4,
    borderColor: '#000',
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    letterSpacing: 1,
  },
  inputWrapper: {
    width: '100%',
    marginBottom: 15,
  },
  pixelLabel: {
    color: '#FBD000', // Mario Yellow
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  input: {
    width: '100%',
    backgroundColor: '#FFF',
    borderWidth: 4,
    borderColor: '#000',
    padding: 12,
    fontSize: 18,
    color: '#000',
    fontWeight: 'bold',
  },
  radioContainer: {
    width: '100%',
    marginTop: 5,
  },
  radioGroup: {
    backgroundColor: '#FBD000', // Mario Yellow background for radio group
    borderWidth: 4,
    borderColor: '#000',
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  radioCircle: {
    height: 24,
    width: 24,
    borderWidth: 3,
    borderColor: '#000',
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioCircleSelected: {
    borderColor: '#E52521',
  },
  radioDot: {
    height: 12,
    width: 12,
    backgroundColor: '#E52521',
  },
  radioLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  radioLabelSelected: {
    color: '#E52521',
  },
  calcButton: {
    marginTop: 30,
    backgroundColor: '#43B047', // Mario Green
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderWidth: 4,
    borderColor: '#000',
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  calcButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  resultBox: {
    marginTop: 30,
    width: '100%',
    backgroundColor: '#049CD8', // Mario Blue
    borderWidth: 4,
    borderColor: '#000',
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    marginBottom: 20,
  },
  resultLabel: {
    fontSize: 14,
    color: '#FFF',
    fontWeight: 'bold',
    marginBottom: 5,
    textDecorationLine: 'underline',
  },
  resultText: {
    fontSize: 22,
    color: '#FFF',
    fontWeight: 'bold',
  },
});
