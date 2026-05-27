import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'

type Props = {
  nameFromCha: string;
  ageFromCha: string;
  onUpdateCha: (newName: string, newAge: string) => void;
}

const ConComponent = (props: Props) => {
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');

  const handleUpdate = () => {
    if (!newName.trim() && !newAge.trim()) {
      Alert.alert('CẢNH BÁO', 'Hãy nhập tên hoặc tuổi mới để nâng cấp cha!');
      return;
    }

    // Truyền dữ liệu lên cha
    props.onUpdateCha(newName, newAge);

    Alert.alert('THÀNH CÔNG', 'Đã truyền năng lượng cho Cha! 🍄');

    // Xóa trắng input
    setNewName('');
    setNewAge('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleBox}>
        <Text style={styles.titleCon}>CON NHỎ</Text>
      </View>

      <View style={styles.displayBox}>
        <Text style={styles.pixelLabel}>DỮ LIỆU TỪ CHA:</Text>
        <Text style={styles.displayText}>TÊN: {props.nameFromCha}</Text>
        <Text style={styles.displayText}>TUỔI: {props.ageFromCha}</Text>
      </View>

      <View style={styles.inputWrapper}>
        <Text style={styles.pixelLabel}>NHẬP TÊN MỚI:</Text>
        <TextInput
            style={styles.input}
            placeholder="TÊN PIXEL..."
            placeholderTextColor="#aaa"
            value={newName}
            onChangeText={setNewName}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Text style={styles.pixelLabel}>NHẬP TUỔI MỚI:</Text>
        <TextInput
            style={styles.input}
            placeholder="TUỔI PIXEL..."
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={newAge}
            onChangeText={setNewAge}
        />
      </View>

      <TouchableOpacity
        style={styles.btnTruyen}
        onPress={handleUpdate}
      >
        <Text style={styles.btnText}>NÂNG CẤP CHA 🚀</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ConComponent

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FBD000', // Mario Yellow
    borderWidth: 4,
    borderColor: '#000',
    padding: 15,
    marginTop: 10,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 5,
  },
  titleBox: {
    backgroundColor: '#049CD8', // Mario Blue
    borderWidth: 3,
    borderColor: '#000',
    padding: 5,
    marginBottom: 15,
    alignSelf: 'flex-start',
  },
  titleCon: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
  },
  displayBox: {
    backgroundColor: '#FFF',
    borderWidth: 3,
    borderColor: '#000',
    padding: 10,
    marginBottom: 10,
  },
  pixelLabel: {
    fontSize: 12,
    color: '#E52521',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  displayText: {
    fontSize: 18,
    color: '#000',
    fontWeight: 'bold',
  },
  inputWrapper: {
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 3,
    borderColor: '#000',
    padding: 8,
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
  },
  btnTruyen: {
    backgroundColor: '#E52521', // Mario Red
    padding: 12,
    borderWidth: 3,
    borderColor: '#000',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  btnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  }
})
