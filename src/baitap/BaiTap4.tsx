import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native'
import React, { useState } from 'react'
import ConComponent from './ConComponent'

const BaiTap4 = () => {
  const [name, setName] = useState('NAME');
  const [age, setAge] = useState('25');

  const handlePrintResult = () => {
    Alert.alert('THÔNG BÁO', `Tên: ${name}\nCấp độ: ${age}`);
  }

  const updateFromCon = (newName: string, newAge: string) => {
    if (newName.trim()) setName(newName.toUpperCase());
    if (newAge.trim()) setAge(newAge);
  }

  return (
    <View style={styles.outerContainer}>
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.headerBox}>
                <Text style={styles.titleCha}>CHA</Text>
            </View>

            <View style={styles.inputWrapper}>
                <Text style={styles.pixelLabel}>TÊN:</Text>
                <TextInput
                    style={styles.inputCha}
                    value={name}
                    onChangeText={setName}
                    placeholder="NHẬP TÊN"
                    placeholderTextColor="#aaa"
                />
            </View>

            <View style={styles.inputWrapper}>
                <Text style={styles.pixelLabel}>TUỔI:</Text>
                <TextInput
                    style={styles.inputCha}
                    value={age}
                    onChangeText={setAge}
                    placeholder="NHẬP TUỔI"
                    placeholderTextColor="#aaa"
                    keyboardType="numeric"
                />
            </View>

            <TouchableOpacity style={styles.btnIn} onPress={handlePrintResult}>
                <Text style={styles.btnInText}>IN RA</Text>
            </TouchableOpacity>

            <View style={styles.conWrapper}>
                <ConComponent
                    nameFromCha={name}
                    ageFromCha={age}
                    onUpdateCha={updateFromCon}
                />
            </View>
        </ScrollView>
    </View>
  )
}

export default BaiTap4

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
  titleCha: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    textTransform: 'uppercase',
    letterSpacing: 2,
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
  inputCha: {
    width: '100%',
    backgroundColor: '#FFF',
    borderWidth: 4,
    borderColor: '#000',
    padding: 10,
    fontSize: 18,
    color: '#049CD8', // Mario Blue
    fontWeight: 'bold',
  },
  btnIn: {
    backgroundColor: '#43B047', // Mario Green
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderWidth: 4,
    borderColor: '#000',
    marginTop: 10,
    marginBottom: 30,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  btnInText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  conWrapper: {
    width: '100%',
  }
})
